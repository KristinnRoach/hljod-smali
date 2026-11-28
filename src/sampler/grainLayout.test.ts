import { expect, test, vi } from 'vite-plus/test';

import type { VoicePlayback } from './playbackState';

// @kidlib/web-audio subclasses AudioWorkletNode at import time.
vi.stubGlobal('AudioWorkletNode', class {});
const { grainAnchor, grainLayout } = await import('./grainLayout');

const values = { trimStart: 0.1, trimEnd: 0.9, loopStart: 0.4, loopEnd: 0.6 };
const params = { grainCount: 2, grainSize: 0.1, grainOffset: 0.2 };

const voice = (overrides: Partial<VoicePlayback> = {}): VoicePlayback => ({
  midiNote: 60,
  phase: 'playing',
  startOrder: 1,
  position: 0.5,
  ...overrides,
});

test('idle anchor sits mid-loop while looping, otherwise mid-trim', () => {
  expect(grainAnchor(undefined, values, true)).toEqual({
    position: 0.5,
    region: { start: 0.4, end: 0.6 },
    direction: 1,
  });
  const anchor = grainAnchor(undefined, { ...values, trimStart: 0.9, trimEnd: 0.3 }, false);
  expect(anchor.region).toEqual({ start: 0.3, end: 0.9 });
  expect(anchor.position).toBeCloseTo(0.6);
  expect(anchor.direction).toBe(-1);
});

test('a sounding voice anchors at its playhead, in the loop only while inside it', () => {
  const loop = { start: 0.4, end: 0.6 };
  const trim = { start: 0.1, end: 0.9, inverted: false };
  expect(grainAnchor(voice({ loop, trim }), values, true).region).toEqual(loop);
  expect(grainAnchor(voice({ position: 0.2, loop, trim }), values, true).region).toEqual(trim);
});

test('a sounding voice ignores its reported loop while looping is off', () => {
  const loop = { start: 0.4, end: 0.6 };
  const trim = { start: 0.1, end: 0.9, inverted: false };
  expect(grainAnchor(voice({ loop, trim }), values, false).region).toEqual(trim);
});

test('spawned grains spread evenly across anchor ± offset, each one grain long', () => {
  // 10 s sample: offset 0.2 -> ±100 ms -> ±0.01; size 100 ms -> 0.01.
  const anchor = { position: 0.5, region: { start: 0, end: 1 }, direction: 1 as const };
  const preview = grainLayout(anchor, params, 10)!;
  expect(preview.zone.start).toBeCloseTo(0.49);
  expect(preview.zone.end).toBeCloseTo(0.51);
  expect(preview.grains).toHaveLength(2);
  expect(preview.grains[0].start).toBeCloseTo(0.495);
  expect(preview.grains[0].end).toBeCloseTo(0.505);
  expect(preview.grains[1].start).toBeCloseTo(0.505);
});

test('backward playback draws grains backward', () => {
  const anchor = { position: 0.5, region: { start: 0, end: 1 }, direction: -1 as const };
  const [grain] = grainLayout(anchor, { ...params, grainCount: 1 }, 10)!.grains;
  expect(grain.start).toBeCloseTo(0.5);
  expect(grain.end).toBeCloseTo(0.49);
});

test('zone is capped at half the region and grains start inside it', () => {
  const anchor = { position: 0.42, region: { start: 0.4, end: 0.44 }, direction: 1 as const };
  const preview = grainLayout(anchor, { ...params, grainCount: 8, grainOffset: 1 }, 1)!;
  expect(preview.zone.start).toBeCloseTo(0.4);
  expect(preview.zone.end).toBeCloseTo(0.44);
  for (const grain of preview.grains) {
    expect(grain.start).toBeGreaterThanOrEqual(0.4);
    expect(grain.start).toBeLessThan(0.44);
  }
});

test('zero grains or empty sample has no preview', () => {
  const anchor = { position: 0.5, region: { start: 0, end: 1 }, direction: 1 as const };
  expect(grainLayout(anchor, { ...params, grainCount: 0 }, 10)).toBeUndefined();
  expect(grainLayout(anchor, params, 0)).toBeUndefined();
});
