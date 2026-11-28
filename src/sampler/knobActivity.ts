import { createSignal } from 'solid-js';
import type { SamplerParamKey } from '@kidlib/web-audio';

// Which knob is being adjusted, so visuals can explain it while it turns.
// Held while a pointer is down on the knob, then kept for IDLE_MS after the last change.

const IDLE_MS = 1000;

const [adjustedParam, setAdjustedParam] = createSignal<SamplerParamKey | null>(null);
export { adjustedParam };

let idle: ReturnType<typeof setTimeout> | undefined;
let held = false;

/** Call on every knob change (drag, wheel, keyboard). */
export const markAdjusted = (key: SamplerParamKey): void => {
  setAdjustedParam(key);
  clearTimeout(idle);
  if (!held) idle = setTimeout(() => setAdjustedParam(null), IDLE_MS);
};

/** Call on pointerdown: stays adjusted until the pointer is released, even when still. */
export const holdAdjusted = (key: SamplerParamKey): void => {
  held = true;
  markAdjusted(key);
  const release = new AbortController();
  const done = () => {
    release.abort();
    held = false;
    markAdjusted(key);
  };
  window.addEventListener('pointerup', done, { signal: release.signal });
  window.addEventListener('pointercancel', done, { signal: release.signal });
};
