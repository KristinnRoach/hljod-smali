import { For, Show, type Component } from 'solid-js';

import styles from './GrainPreview.module.css';
import {
  GRAIN_FADE_FRACTION,
  GRAIN_PARAMS,
  grainAnchor,
  grainLayout,
  type GrainParams,
} from './grainLayout';
import { adjustedParam } from './knobActivity';
import { latestVoice } from './playbackState';
import { loopEnabled } from './samplePlayer';
import { samplerParamValues } from './samplerParamState';
import Marker from '@/ui/Marker';
import Region from '@/ui/Region';

// Example grains stack in lanes between these heights (0 top, 1 bottom of the waveform).
const LANES_TOP = 0.3;
const LANES_BOTTOM = 0.7;
const LANE_GAP = 0.25; // fraction of a lane left empty between grains

/**
 * Explains the grain knobs while one is adjusted and nothing sounds: the zone grains spawn in (offset),
 * one example grain per spawned grain (count) at its length (size), tapered like the
 * engine's fade. Anchored at the newest playhead, or mid-loop / mid-trim when silent.
 * A child of AudioWaveform, so x is in 0..1 of the sample.
 */
const GrainPreview: Component<{ sampleDuration?: number }> = (props) => {
  const values = samplerParamValues();
  // ponytail: drop the cast once grain params ship in @kidlib/web-audio.
  const params = () => values as unknown as GrainParams;
  // ponytail: hidden while a note sounds, so live grains stay readable; revisit for the final UI.
  const active = () => {
    const key: string | null = adjustedParam();
    return !latestVoice() && GRAIN_PARAMS.some((grainKey) => grainKey === key);
  };
  const anchor = () => grainAnchor(latestVoice(), values, loopEnabled());
  const layout = () => grainLayout(anchor(), params(), props.sampleDuration ?? 0);
  const fade = GRAIN_FADE_FRACTION;

  return (
    <g class={styles.preview} classList={{ [styles.active]: active() }}>
      <defs>
        <linearGradient id="grain-taper">
          <stop offset={0} class={styles.taperEdge} />
          <stop offset={fade} class={styles.taperBody} />
          <stop offset={1 - fade} class={styles.taperBody} />
          <stop offset={1} class={styles.taperEdge} />
        </linearGradient>
      </defs>
      <Show when={layout()}>
        {(shown) => {
          const laneHeight = () => (LANES_BOTTOM - LANES_TOP) / shown().grains.length;
          return (
            <>
              <Region x1={shown().zone.start} x2={shown().zone.end} class={styles.zone} />
              <Marker x={shown().zone.start} class={styles.zoneEdge} />
              <Marker x={shown().zone.end} class={styles.zoneEdge} />
              <Marker x={anchor().position} class={styles.anchor} />
              <For each={shown().grains}>
                {(grain, i) => (
                  <Region
                    x1={grain.start}
                    x2={grain.end}
                    y1={LANES_TOP + i() * laneHeight() + (laneHeight() * LANE_GAP) / 2}
                    y2={LANES_TOP + (i() + 1) * laneHeight() - (laneHeight() * LANE_GAP) / 2}
                    class={styles.grain}
                  />
                )}
              </For>
            </>
          );
        }}
      </Show>
    </g>
  );
};

export default GrainPreview;
