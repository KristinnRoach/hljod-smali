import { expect, test, vi } from 'vite-plus/test';
import { createRoot, createSignal } from 'solid-js';
import type { SamplePlayer } from '@kidlib/web-audio';
import { bindSamplerParams } from './bindSamplerParams';

// Exercise client reactivity without rendering controls or starting Web Audio.
vi.mock('solid-js', () => vi.importActual('solid-js/dist/solid.js'));
const [params, setParams] = createSignal<Record<string, unknown>>({
  volume: 0,
  loopStart: 0,
  loopEnd: 1,
});
vi.mock('./samplerParamState', () => ({ samplerParamValues: () => params() }));

test('sends all params to a new player, then only changes, and stops on disposal', () => {
  const createPlayer = () => {
    const applyParams = vi.fn();
    return { player: { applyParams } as unknown as SamplePlayer, applyParams };
  };
  const first = createPlayer();
  const second = createPlayer();
  const [player, setPlayer] = createSignal<SamplePlayer | null>(null);
  const dispose = createRoot((stop) => {
    bindSamplerParams(player);
    return stop;
  });

  setPlayer(first.player);
  expect(first.applyParams).toHaveBeenLastCalledWith({ volume: 0, loopStart: 0, loopEnd: 1 });

  setParams((values) => ({ ...values, loopStart: 0.6, loopEnd: 0.4 }));
  expect(first.applyParams).toHaveBeenLastCalledWith({ loopStart: 0.6, loopEnd: 0.4 });

  setPlayer(null);
  setParams((values) => ({ ...values, volume: 0.3 }));
  expect(first.applyParams).toHaveBeenCalledTimes(2);

  setPlayer(second.player);
  expect(second.applyParams).toHaveBeenLastCalledWith({
    volume: 0.3,
    loopStart: 0.6,
    loopEnd: 0.4,
  });

  dispose();
  setParams((values) => ({ ...values, volume: 0.4 }));
  expect(second.applyParams).toHaveBeenCalledTimes(1);
});
