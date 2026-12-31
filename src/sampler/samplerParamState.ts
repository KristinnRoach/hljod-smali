import { createStore } from 'solid-js/store';
import {
  samplerParams,
  // @ts-expect-error ships in the next @kidlib/web-audio
  type NumberParamDescriptor,
  type SamplerParams,
  type SamplerParamValues,
} from '@kidlib/web-audio';
import { oneOf, persistedSignal } from '@/lib/persistedSignal';

const DRAFT_STORAGE_KEY = 'play:working-param-draft:v1';

/** Loop length as a signed fraction of the sample. Derived from the loop points, not sent to the player. */
const loopDuration: NumberParamDescriptor = {
  kind: 'number',
  label: 'Loop Length',
  min: -1,
  max: 1,
  defaultValue: 1,
  format: samplerParams.loopEnd.format,
};

/** Every param the app shows: the player's, plus `loopDuration`. */
export const appParams = { ...samplerParams, loopDuration };

export type AppParamKey = keyof typeof appParams;
export type AppParamValues = SamplerParamValues & { loopDuration: number };
export type NumberParamKey = {
  [K in AppParamKey]: AppParamValues[K] extends number ? K : never;
}[AppParamKey];

// @ts-expect-error ships in the next @kidlib/web-audio
export const defaultSamplerParamValues = {
  ...Object.fromEntries(Object.entries(appParams).map(([k, d]) => [k, d.defaultValue])),
  // The app's own default; the player starts monophonic.
  feedbackMode: 'polyphonic',
} as AppParamValues;

/** The value to store for `key`, or undefined if it can't be used. */
export const parseParamValue = (key: AppParamKey, value: unknown) => {
  const descriptor = appParams[key];
  // @ts-expect-error ships in the next @kidlib/web-audio
  if (descriptor.kind === 'choice') return descriptor.options.find((option) => option === value);
  if (descriptor.kind === 'boolean') {
    // 0 and 1 come from data saved while toggles were numbers.
    if (value === 0 || value === 1) return value === 1;
    return typeof value === 'boolean' ? value : undefined;
  }
  return Number.isFinite(value) ? (value as number) : undefined;
};

const parseParamValues = (values: object): Partial<AppParamValues> =>
  Object.fromEntries(
    Object.entries(values)
      .filter(([key]) => key in appParams)
      .map(([key, value]) => [key, parseParamValue(key as AppParamKey, value)])
      .filter(([, value]) => value !== undefined),
  );

/** Filter param names before web-audio 0.15. */
type OldFilterParams = { highpassFilter?: number; lowpassFilter?: number };

/**
 * Converts params saved before web-audio 0.15: renames the filters, and turns LFO values
 * from knob positions into Hz and cents. The stored data is left alone.
 */
export const convertSavedParams = (saved: SamplerParams & OldFilterParams): SamplerParams => {
  const { highpassFilter, lowpassFilter, ...current } = saved;
  const converted: SamplerParams = {
    ...(highpassFilter !== undefined && { voiceHighpassFilter: highpassFilter }),
    ...(lowpassFilter !== undefined && { voiceLowpassFilter: lowpassFilter }),
    ...current,
  };
  // Saves with LFO knob positions have no `feedbackMode`; every later one does.
  if ('feedbackMode' in converted) return converted;
  for (const key of ['gainLFORate', 'pitchLFORate'] as const) {
    if (converted[key] !== undefined) converted[key] = converted[key] * 100 + 0.1;
  }
  if (converted.pitchLFODepth !== undefined) converted.pitchLFODepth *= 200;
  return converted;
};

const loadDraft = (): AppParamValues => {
  const values = { ...defaultSamplerParamValues };
  try {
    const draft = JSON.parse(sessionStorage.getItem(DRAFT_STORAGE_KEY) ?? '{}') as SamplerParams;
    Object.assign(values, parseParamValues(convertSavedParams(draft)));
  } catch {
    // Session persistence is best-effort; descriptor defaults remain valid.
  }
  values.loopDuration = values.loopEnd - values.loopStart;
  return values;
};

const [paramValueStore, setParamValueStore] = createStore<AppParamValues>(loadDraft());

export const samplerParamValues = () => paramValueStore;

export const [loopDurationLocked, setLoopDurationLocked] = persistedSignal(
  'sampler:loop-duration-locked',
  false,
  oneOf([true, false]),
);

export const [zoomScaledParams, setZoomScaledParams] = persistedSignal<readonly NumberParamKey[]>(
  'sampler:zoom-scaled-params',
  [],
  (stored) =>
    Array.isArray(stored)
      ? [
          ...new Set(
            stored.filter(
              (key): key is NumberParamKey =>
                typeof key === 'string' &&
                key in appParams &&
                appParams[key as AppParamKey].kind === 'number',
            ),
          ),
        ]
      : undefined,
);

type RangeConstraint = {
  /**
   * free: no limit.
   * overlap: trimStart <= loopEnd and trimEnd >= loopStart.
   * inside: trimStart <= loopStart and trimEnd >= loopEnd.
   */
  limit: 'free' | 'overlap' | 'inside';
  /** At the limit: push the other range, or stop. */
  onLimit: 'push' | 'stop';
  allowInverted: boolean;
};

/** Change these to change how trim and loop limit each other. */
const rangeConstraints: Record<'trim' | 'loop', RangeConstraint> = {
  /** While editing trim. */
  trim: { limit: 'overlap', onLimit: 'push', allowInverted: false },
  /** While editing the loop. */
  loop: { limit: 'inside', onLimit: 'stop', allowInverted: true },
};

/**
 * Applies `rangeConstraints` to `values` in place.
 *
 * Known edge cases, not handled:
 * - Pushed points don't return when the push is undone.
 * - Trim pushing the loop can collapse it to zero length (inside).
 * - Ranges touching at a single point count as overlapping.
 * - Moving the whole loop into the limit changes its length (loop onLimit stop).
 * - With different limits, trim edits can leave loop points outside trim; they snap in when edited.
 * - Changing trim and loop together (presets, zoom) counts as a trim edit.
 * - Dragging one point quickly past its other end can make the other end jump
 *   (with inversion allowed).
 * - Applies while looping is off too, but not to a loaded draft until the first edit.
 */
const constrainRanges = (values: AppParamValues): void => {
  const previous = paramValueStore;

  // Inversion off: the edited point stops at the other one.
  if (!rangeConstraints.trim.allowInverted && values.trimStart > values.trimEnd) {
    if (values.trimStart !== previous.trimStart) values.trimStart = values.trimEnd;
    else values.trimEnd = values.trimStart;
  }
  if (!rangeConstraints.loop.allowInverted && values.loopStart > values.loopEnd) {
    if (values.loopStart !== previous.loopStart) values.loopStart = values.loopEnd;
    else values.loopEnd = values.loopStart;
  }

  const trimEdited = values.trimStart !== previous.trimStart || values.trimEnd !== previous.trimEnd;

  const loopStartEdited = values.loopStart !== previous.loopStart;
  const loopEndEdited = values.loopEnd !== previous.loopEnd;
  if (!trimEdited && !loopStartEdited && !loopEndEdited) return;

  const { limit, onLimit } = trimEdited ? rangeConstraints.trim : rangeConstraints.loop;
  if (limit === 'free') return;

  const moveTrim = trimEdited ? onLimit === 'stop' : onLimit === 'push';

  // Low/high ends, whichever way each range points.
  const trimInverted = values.trimStart > values.trimEnd;
  const trimLow = trimInverted ? 'trimEnd' : 'trimStart';
  const trimHigh = trimInverted ? 'trimStart' : 'trimEnd';
  const loopInverted = values.loopStart > values.loopEnd;
  const loopLow = loopInverted ? 'loopEnd' : 'loopStart';
  const loopHigh = loopInverted ? 'loopStart' : 'loopEnd';

  if (moveTrim) {
    // Loop ends that trim must reach.
    const startLimit = limit === 'overlap' ? loopHigh : loopLow;
    const endLimit = limit === 'overlap' ? loopLow : loopHigh;
    values[trimLow] = Math.min(values[trimLow], values[startLimit]);
    values[trimHigh] = Math.max(values[trimHigh], values[endLimit]);
  } else if (limit === 'overlap') {
    values[loopHigh] = Math.max(values[loopHigh], values[trimLow]);
    values[loopLow] = Math.min(values[loopLow], values[trimHigh]);
  } else {
    const clampToTrim = (x: number) => Math.max(values[trimLow], Math.min(values[trimHigh], x));
    // Editing one loop point leaves the other where it is.
    if (trimEdited || loopStartEdited) values.loopStart = clampToTrim(values.loopStart);
    if (trimEdited || loopEndEdited) values.loopEnd = clampToTrim(values.loopEnd);
  }
};

/** Only writer of the store: derives loopDuration, writes, persists the draft. */
const commitParamValues = (values: AppParamValues): void => {
  constrainRanges(values);
  values.loopDuration = values.loopEnd - values.loopStart;

  setParamValueStore(values);
  try {
    sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(paramValueStore));
  } catch {
    // Live state remains usable when session storage is unavailable.
  }
};

/** Remap selected normalized parameters between ranges, clamping to 0..1. */
export const scaleSamplerParamRange = (
  keys: readonly NumberParamKey[],
  previous: { start: number; end: number },
  next: { start: number; end: number },
): void => {
  const span = previous.end - previous.start;
  if (span <= 0) return;
  const values = { ...paramValueStore };
  for (const key of keys) {
    if (key === 'loopDuration') continue;
    const position = (values[key] - previous.start) / span;
    values[key] = Math.max(0, Math.min(1, next.start + position * (next.end - next.start)));
  }
  if (keys.includes('loopDuration')) {
    values.loopEnd = Math.max(
      0,
      Math.min(
        1,
        values.loopStart + (paramValueStore.loopDuration * (next.end - next.start)) / span,
      ),
    );
  }
  // Apply together so intermediate trim bounds cannot collapse the loop.
  commitParamValues(values);
};

/** Move the whole loop to a normalized Start, preserving its signed length. */
export const moveLoop = (start: number): void => {
  if (!Number.isFinite(start)) return;
  const duration = paramValueStore.loopDuration;
  const loopStart = Math.max(Math.max(0, -duration), Math.min(start, 1 - Math.max(0, duration)));
  commitParamValues({ ...paramValueStore, loopStart, loopEnd: loopStart + duration });
};

/** Set one param from the UI, applying the Duration lock and Duration -> End derivation. */
export const setSamplerParamValue = <K extends AppParamKey>(
  key: K,
  value: AppParamValues[K],
): void => {
  if (parseParamValue(key, value) === undefined || paramValueStore[key] === value) return;

  if (key === 'loopStart' && loopDurationLocked()) return moveLoop(value as number);

  const values = { ...paramValueStore, [key]: value };
  if (key === 'loopDuration') {
    values.loopEnd = Math.max(0, Math.min(1, values.loopStart + values.loopDuration));
  }
  commitParamValues(values);
};

export const snapshotSamplerParamValues = (): AppParamValues => ({
  ...samplerParamValues(),
});

/** Set several params at once. Values that can't be used are skipped. */
export const restoreSamplerParamValues = (values: Partial<AppParamValues>): void => {
  const next = { ...paramValueStore, ...parseParamValues(values) };
  if (values.loopDuration !== undefined && values.loopEnd === undefined) {
    next.loopEnd = Math.max(0, Math.min(1, next.loopStart + next.loopDuration));
  }
  commitParamValues(next);
};
