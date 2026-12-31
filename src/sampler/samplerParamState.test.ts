import { beforeEach, expect, test, vi } from 'vite-plus/test';

// @kidlib/web-audio subclasses AudioWorkletNode at import time.
vi.stubGlobal('AudioWorkletNode', class {});
const {
  convertSavedParams,
  samplerParamValues,
  setSamplerParamValue,
  scaleSamplerParamRange,
  setLoopDurationLocked,
  restoreSamplerParamValues,
} = await import('./samplerParamState');

// Tests keep the loop inside trim and nothing inverted, so they hold for any `rangeConstraints`.
beforeEach(() => {
  setLoopDurationLocked(false);
  restoreSamplerParamValues({ trimStart: 0, trimEnd: 1, loopStart: 0.2, loopEnd: 0.8 });
});

test('zoom scales all playback points together and reset restores their positions', () => {
  setSamplerParamValue('trimStart', 0);
  setSamplerParamValue('trimEnd', 1);
  setSamplerParamValue('loopStart', 0.2);
  setSamplerParamValue('loopEnd', 0.8);
  const full = { start: 0, end: 1 };
  const zoomed = { start: 0.25, end: 0.75 };

  scaleSamplerParamRange(['trimStart', 'trimEnd', 'loopStart', 'loopEnd'], full, zoomed);
  expect(samplerParamValues().trimStart).toBe(0.25);
  expect(samplerParamValues().trimEnd).toBe(0.75);
  expect(samplerParamValues().loopStart).toBeCloseTo(0.35);
  expect(samplerParamValues().loopEnd).toBeCloseTo(0.65);

  scaleSamplerParamRange(['trimStart', 'trimEnd', 'loopStart', 'loopEnd'], zoomed, full);
  expect(samplerParamValues().trimStart).toBe(0);
  expect(samplerParamValues().trimEnd).toBe(1);
  expect(samplerParamValues().loopStart).toBeCloseTo(0.2);
  expect(samplerParamValues().loopEnd).toBeCloseTo(0.8);
});

test('moving the viewport past the old loop preserves its width', () => {
  setSamplerParamValue('trimStart', 0);
  setSamplerParamValue('trimEnd', 1);
  setSamplerParamValue('loopStart', 0.2);
  setSamplerParamValue('loopEnd', 0.4);

  scaleSamplerParamRange(
    ['trimStart', 'trimEnd', 'loopStart', 'loopEnd'],
    { start: 0, end: 1 },
    { start: 0.8, end: 1 },
  );
  expect(samplerParamValues().loopStart).toBeCloseTo(0.84);
  expect(samplerParamValues().loopEnd).toBeCloseTo(0.88);
});

test('scales only selected parameters', () => {
  setSamplerParamValue('loopStart', 0.6);

  scaleSamplerParamRange(['trimStart'], { start: 0, end: 1 }, { start: 0.25, end: 0.75 });

  expect(samplerParamValues().trimStart).toBe(0.25);
  expect(samplerParamValues().loopStart).toBe(0.6);
});

test('zoom scaling reads the current parameter selection', async () => {
  const { zoomScaledParams, setZoomScaledParams } = await import('./samplerParamState');

  const original = zoomScaledParams();
  try {
    setSamplerParamValue('loopStart', 0.6);
    setZoomScaledParams(['trimStart']);
    scaleSamplerParamRange(zoomScaledParams(), { start: 0, end: 1 }, { start: 0.25, end: 0.75 });
    expect(samplerParamValues().trimStart).toBe(0.25);
    expect(samplerParamValues().loopStart).toBe(0.6);

    setZoomScaledParams(['loopStart']);
    scaleSamplerParamRange(zoomScaledParams(), { start: 0.25, end: 0.75 }, { start: 0, end: 1 });
    expect(samplerParamValues().trimStart).toBe(0.25);
    expect(samplerParamValues().loopStart).toBeCloseTo(0.7);
  } finally {
    setZoomScaledParams(original);
  }
});

test('loop endpoints and duration stay consistent, including boundary clamping', () => {
  setSamplerParamValue('loopStart', 0.6);
  setSamplerParamValue('loopEnd', 0.9);
  expect(samplerParamValues().loopDuration).toBeCloseTo(0.3);

  setSamplerParamValue('loopDuration', 0.2);
  expect(samplerParamValues().loopStart).toBe(0.6);
  expect(samplerParamValues().loopEnd).toBeCloseTo(0.8);

  setSamplerParamValue('loopDuration', 1);
  expect(samplerParamValues().loopEnd).toBe(1);
  expect(samplerParamValues().loopDuration).toBeCloseTo(0.4);
});

test('restore uses endpoints when a saved duration disagrees', () => {
  restoreSamplerParamValues({ loopStart: 0.3, loopEnd: 0.8, loopDuration: 1 });
  expect(samplerParamValues().loopDuration).toBeCloseTo(0.5);
  restoreSamplerParamValues({ loopDuration: 0.3 });
  expect(samplerParamValues().loopEnd).toBeCloseTo(0.6);
});

test('zoom scales a selected duration as a length', () => {
  setSamplerParamValue('loopStart', 0.2);
  setSamplerParamValue('loopDuration', 0.4);
  scaleSamplerParamRange(['loopDuration'], { start: 0, end: 1 }, { start: 0.25, end: 0.75 });
  expect(samplerParamValues().loopStart).toBe(0.2);
  expect(samplerParamValues().loopDuration).toBeCloseTo(0.2);
  expect(samplerParamValues().loopEnd).toBeCloseTo(0.4);
});

test.each([0.2, 0])('locked Start moves the loop with duration %s', (duration) => {
  setSamplerParamValue('loopStart', 0.5);
  setSamplerParamValue('loopDuration', duration);
  setLoopDurationLocked(true);
  try {
    setSamplerParamValue('loopStart', 0.6);
    expect(samplerParamValues().loopStart).toBe(0.6);
    expect(samplerParamValues().loopEnd).toBeCloseTo(0.6 + duration);

    setSamplerParamValue('loopStart', 1);
    expect(samplerParamValues().loopStart).toBeCloseTo(1 - duration);
    expect(samplerParamValues().loopEnd).toBeCloseTo(1);
    expect(samplerParamValues().loopDuration).toBeCloseTo(duration);

    setSamplerParamValue('loopStart', 0);
    expect(samplerParamValues().loopStart).toBeCloseTo(0);
    expect(samplerParamValues().loopEnd).toBeCloseTo(duration);
    expect(samplerParamValues().loopDuration).toBeCloseTo(duration);
  } finally {
    setLoopDurationLocked(false);
  }
});

test('Duration and End remain editable while locked; unlocking leaves End fixed', () => {
  setSamplerParamValue('loopStart', 0.5);
  setLoopDurationLocked(true);
  try {
    setSamplerParamValue('loopDuration', 0.2);
    expect(samplerParamValues().loopStart).toBe(0.5);
    expect(samplerParamValues().loopEnd).toBeCloseTo(0.7);

    setSamplerParamValue('loopEnd', 0.9);
    expect(samplerParamValues().loopDuration).toBeCloseTo(0.4);
    setSamplerParamValue('loopStart', 0.4);
    expect(samplerParamValues().loopEnd).toBeCloseTo(0.8);

    setLoopDurationLocked(false);
    setSamplerParamValue('loopStart', 0.2);
    expect(samplerParamValues().loopEnd).toBeCloseTo(0.8);
    expect(samplerParamValues().loopDuration).toBeCloseTo(0.6);
  } finally {
    setLoopDurationLocked(false);
  }
});

test('params saved before web-audio 0.15 convert LFO knob positions to Hz and cents', () => {
  const old = { volume: 0.5, gainLFORate: 0.03, pitchLFORate: 0, pitchLFODepth: 0.5 };
  const converted = convertSavedParams(old);
  expect(converted.volume).toBe(0.5);
  expect(converted.gainLFORate).toBeCloseTo(3.1);
  expect(converted.pitchLFORate).toBeCloseTo(0.1);
  expect(converted.pitchLFODepth).toBeCloseTo(100);

  // A current save, which has every param, is left as it is.
  const current = { ...converted, feedbackMode: 'monophonic' as const };
  expect(convertSavedParams(current)).toEqual(current);
});

test('params saved before web-audio 0.15 move to the voice filters, unless those are saved too', () => {
  expect(convertSavedParams({ highpassFilter: 200, lowpassFilter: 3000 })).toEqual({
    voiceHighpassFilter: 200,
    voiceLowpassFilter: 3000,
  });
  const both = { highpassFilter: 200, voiceHighpassFilter: 90, lowpassFilter: 3000 };
  expect(convertSavedParams({ ...both, feedbackMode: 'monophonic' } as object)).toEqual({
    feedbackMode: 'monophonic',
    voiceHighpassFilter: 90,
    voiceLowpassFilter: 3000,
  });
});

test('restore keeps toggles and choices, reads 0 and 1 as off and on, and skips unusable values', () => {
  // @ts-expect-error ships in the next @kidlib/web-audio
  restoreSamplerParamValues({ grainLoop: false, playbackDirection: 'reverse', volume: 0.4 });
  restoreSamplerParamValues({
    grainLoop: 1,
    loopUntilRelease: 0,
    playbackDirection: 'sideways',
    volume: null,
    removedParam: 1,
  } as object);

  const values = samplerParamValues();
  expect(values.grainLoop).toBe(true);
  expect(values.loopUntilRelease).toBe(false);
  // @ts-expect-error ships in the next @kidlib/web-audio
  expect(values.playbackDirection).toBe('reverse');
  expect(values.volume).toBe(0.4);
  expect(values).not.toHaveProperty('removedParam');
});
