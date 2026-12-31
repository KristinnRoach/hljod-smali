import { createEffect, type Accessor } from 'solid-js';
import type { SamplePlayer } from '@kidlib/web-audio';
import { samplerParamValues, type AppParamValues } from './samplerParamState';

/**
 * Sends param changes to the player, and every param to a new player.
 * Call once in the sampler's Solid owner; it follows player replacement and disposal.
 */
export function bindSamplerParams(player: Accessor<SamplePlayer | null>): void {
  type Sent = { player: SamplePlayer | null; values: Partial<AppParamValues> };

  createEffect<Sent>(
    (sent) => {
      const current = player();
      const values = { ...samplerParamValues() };
      if (current) {
        const known = current === sent.player ? sent.values : {};
        const changed = Object.entries(values).filter(
          ([key, value]) => known[key as keyof AppParamValues] !== value,
        );
        // The player ignores `loopDuration`, which is the app's own.
        current.applyParams(Object.fromEntries(changed));
      }
      return { player: current, values };
    },
    { player: null, values: {} },
  );
}
