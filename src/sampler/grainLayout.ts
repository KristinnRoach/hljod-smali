// ponytail: drop the @ts-expect-error lines once these ship in @kidlib/web-audio.
// @ts-expect-error ships in the next @kidlib/web-audio
import { SPAWNED_GRAIN_FADE_FRACTION } from '@kidlib/web-audio';
// @ts-expect-error ships in the next @kidlib/web-audio
import { SPAWNED_GRAIN_MAX_OFFSET_SECONDS } from '@kidlib/web-audio';

import type { Range01, VoicePlayback } from './playbackState';

export const GRAIN_FADE_FRACTION: number = SPAWNED_GRAIN_FADE_FRACTION;

export const GRAIN_PARAMS = ['numGrains', 'grainSize', 'grainOffset'] as const;
export type GrainParams = Record<(typeof GRAIN_PARAMS)[number], number>;

/** Where grains spawn around, and the region the engine keeps them in. */
export type GrainAnchor = { position: number; region: Range01; direction: 1 | -1 };

export type GrainLayout = {
  /** Where spawned grains can start: anchor ± offset, inside the region. */
  zone: Range01;
  /** One example per spawned grain, start to end in play direction (end < start backward). */
  grains: Range01[];
};

const ordered = (a: number, b: number): Range01 => ({ start: Math.min(a, b), end: Math.max(a, b) });

/**
 * A sounding voice anchors at its playhead, in the region the engine uses: the loop
 * window while the playhead is in it, otherwise the trim range. With nothing sounding,
 * it anchors mid-loop (looping) or mid-trim, so the zone isn't clipped at an edge.
 */
export const grainAnchor = (
  voice: VoicePlayback | undefined,
  values: { trimStart: number; trimEnd: number; loopStart: number; loopEnd: number },
  loopEnabled: boolean,
): GrainAnchor => {
  if (voice?.position !== undefined) {
    const trim = voice.trim ?? { start: 0, end: 1, inverted: false };
    const { loop, position } = voice;
    // Voices keep their last reported loop after looping is turned off; the engine ignores it then.
    const inLoop = loopEnabled && loop && position >= loop.start && position <= loop.end;
    return {
      position,
      region: inLoop ? { start: loop.start, end: Math.min(loop.end, trim.end) } : trim,
      direction: trim.inverted ? -1 : 1,
    };
  }
  const trim = ordered(values.trimStart, values.trimEnd);
  const loop = ordered(values.loopStart, values.loopEnd);
  const loopInTrim = { start: Math.max(loop.start, trim.start), end: Math.min(loop.end, trim.end) };
  const region = loopEnabled && loopInTrim.start < loopInTrim.end ? loopInTrim : trim;
  return {
    position: (region.start + region.end) / 2,
    region,
    direction: values.trimStart > values.trimEnd ? -1 : 1,
  };
};

/**
 * Zone and evenly spread example grains for the grain knobs, in 0..1 of the sample.
 * The engine picks offsets at random; even spacing keeps the preview still while adjusting.
 * None with a single grain (the playhead alone).
 */
export const grainLayout = (
  anchor: GrainAnchor,
  params: GrainParams,
  sampleDuration: number,
): GrainLayout | undefined => {
  const spawned = Math.round(params.numGrains) - 1;
  if (spawned < 1 || !(sampleDuration > 0)) return;

  const { position, region, direction } = anchor;
  const maxOffset = (params.grainOffset * SPAWNED_GRAIN_MAX_OFFSET_SECONDS) / sampleDuration;
  const halfZone = Math.min(maxOffset, (region.end - region.start) / 2);
  const length = (params.grainSize / sampleDuration) * direction;
  const lastStart = Math.max(region.start, region.end - 1e-9);

  const grains = Array.from({ length: spawned }, (_, i) => {
    const spread = -1 + (2 * (i + 0.5)) / spawned; // -1..1, centered
    const start = Math.min(Math.max(position + spread * halfZone, region.start), lastStart);
    return { start, end: start + length };
  });
  return {
    zone: {
      start: Math.max(region.start, position - halfZone),
      end: Math.min(region.end, position + halfZone),
    },
    grains,
  };
};
