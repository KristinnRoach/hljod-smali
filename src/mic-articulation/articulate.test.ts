import { expect, test, vi } from 'vite-plus/test';
import { onNote, playNote, releaseNote } from '@/io/noteInput';
import { articulate } from './articulate';

function chord() {
  const player = { play: vi.fn(), release: vi.fn() };
  const mode = articulate(player, () => {});
  for (const note of [67, 60, 64]) playNote(player, note);
  const pitches = () => player.play.mock.calls.map(([note]) => note);
  return { player, mode, pitches };
}

test('strums in pitch order, reverses and cancels pending notes on release and stop', () => {
  vi.useFakeTimers();
  const { player, mode, pitches } = chord();
  try {
    expect(pitches()).toEqual([]);
    mode.trigger('Strum', 1, 40);
    expect(pitches()).toEqual([60]);
    vi.advanceTimersByTime(20);
    expect(pitches()).toEqual([60, 64]);
    vi.advanceTimersByTime(20);
    mode.trigger('Strum', 1, 40);
    releaseNote(player, 64);
    vi.advanceTimersByTime(40);
    expect(pitches()).toEqual([60, 64, 67, 67, 60]);
    mode.trigger('Strum', 1, 40);
    mode.stop();
    vi.runAllTimers();
    expect(pitches()).toEqual([60, 64, 67, 67, 60, 60]);
    expect(player.release.mock.calls.flat()).toEqual([64, 67, 60]);
    playNote(player, 70);
    expect(player.play).toHaveBeenLastCalledWith(70, 100);
  } finally {
    mode.stop();
    vi.useRealTimers();
  }
});

test('pluck follows the changing chord and records the triggered notes with dynamics', () => {
  const events: number[] = [];
  const unsubscribe = onNote(({ velocity }) => events.push(velocity));
  const { player, mode, pitches } = chord();
  try {
    mode.trigger('Pluck', 0, 0);
    playNote(player, 64, 0);
    mode.trigger('Pluck', 1, 0);
    mode.trigger('Pluck', 1, 0);
    expect(pitches()).toEqual([60, 67, 60]);
    expect(events).toEqual([30, 0, 127, 127]);
  } finally {
    unsubscribe();
    mode.stop();
  }
});

test('bow sustains through brief gaps, tracks chord changes and restarts after the fade', () => {
  const { player, mode, pitches } = chord();
  try {
    mode.bow(0, 0, 200);
    expect(pitches()).toEqual([]);
    mode.bow(0.4, 1, 200);
    mode.bow(0, 1.1, 200);
    mode.bow(0.7, 1.2, 200);
    expect(pitches()).toEqual([67, 60, 64]);
    releaseNote(player, 60);
    playNote(player, 72);
    mode.bow(1, 1.3, 200);
    expect(pitches()).toEqual([67, 60, 64, 72]);
    mode.bow(0, 2, 200);
    mode.bow(0, 2.25, 200);
    expect(player.release.mock.calls.flat()).toEqual([60, 67, 64, 72]);
    mode.bow(0.9, 3, 200);
    expect(pitches().slice(4)).toEqual([67, 64, 72]);
    mode.reset();
    expect(player.release).toHaveBeenCalledTimes(7);
  } finally {
    mode.stop();
  }
});
