import { expect, test, vi } from 'vite-plus/test';
import type { SamplePlayer } from '@kidlib/web-audio';

import { applyEnvelopes } from './envelopeDraft';

/** The points the player receives when `points` were saved for envelope `id`. */
const appliedPoints = (id: string, points: object[]) => {
  const updateEnvelope = vi.fn();
  const player = { resetEnvelope: () => {}, updateEnvelope } as unknown as SamplePlayer;
  const shape = { points, mode: { type: 'once' }, sustainPoint: 0, releasePoint: 0 };
  applyEnvelopes(player, { [id]: { enabled: true, timeScale: 1, shape } });
  return updateEnvelope.mock.calls[0][1].shape.points;
};

const saved = [
  { time: 0, value: 0, curve: 'exponential' },
  { time: 1, value: 1, curve: 'exponential', tension: -2 },
  { time: 2, value: 0.5, curve: 'linear', tension: 3 },
  { time: 3, value: 0 },
];

test('old amp points keep the bend they played with', () => {
  expect(appliedPoints('amp', saved)).toStrictEqual([
    { time: 0, value: 0, tension: 4 },
    { time: 1, value: 1, tension: -2 },
    { time: 2, value: 0.5 },
    { time: 3, value: 0 },
  ]);
});

test.each(['pitch', 'filter', 'pan', 'loopEnd'])(
  'old %s points stay straight unless they were bent',
  (id) => {
    expect(appliedPoints(id, saved)).toStrictEqual([
      { time: 0, value: 0 },
      { time: 1, value: 1, tension: -2 },
      { time: 2, value: 0.5 },
      { time: 3, value: 0 },
    ]);
  },
);

test('points without a curve pass through unchanged', () => {
  const points = [
    { time: 0, value: 0, tension: 7 },
    { time: 1, value: 1 },
  ];
  expect(appliedPoints('amp', points)).toStrictEqual(points);
});
