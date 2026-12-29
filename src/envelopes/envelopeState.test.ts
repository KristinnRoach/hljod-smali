import { expect, test } from 'vite-plus/test';
import type { EnvelopeConfig, EnvelopeMode } from '@kidlib/web-audio';

import { addPoint, bendSegment, movePoint, removePoint, snapValue } from './envelopeState';

const baseState = (mode: EnvelopeMode = { type: 'once' }): EnvelopeConfig => ({
  enabled: true,
  timeScale: 1,
  shape: {
    points: [
      { time: 0, value: 0 },
      { time: 0.5, value: 1 },
      { time: 1, value: 0 },
    ],
    mode,
    sustainPoint: 1,
    releasePoint: 1,
  },
});

test('a dragged point is clamped to its neighbours and the value range', () => {
  const state = baseState();
  const moved = movePoint(state, 1, 5, 3);

  // Just short of the next point: the package rejects equal point times.
  expect(moved.shape.points[1]).toEqual({ time: 0.999, value: 1 });
  // Untouched points and the input snapshot both survive.
  expect(moved.shape.points[0]).toEqual(state.shape.points[0]);
  expect(moved.shape.points[0]).toBe(state.shape.points[0]);
  expect(moved.shape.points[2]).toBe(state.shape.points[2]);
  expect(state.shape.points[1].time).toBe(0.5);
});

test('moving to the current or clamped position is a no-op', () => {
  const state = baseState();
  const atBoundary = movePoint(state, 1, 5, 3);

  expect(movePoint(state, 1, 0.5, 1)).toBe(state);
  expect(movePoint(atBoundary, 1, 5, 3)).toBe(atBoundary);
});

test('endpoint points keep their time while their value can move', () => {
  const state = baseState();

  const first = movePoint(state, 0, 5, 0.75);
  const last = movePoint(state, 2, -5, 0.25);

  expect(first.shape.points[0]).toEqual({ time: 0, value: 0.75 });
  expect(last.shape.points[2]).toEqual({ time: 1, value: 0.25 });
});

test('an edit returns a complete snapshot', () => {
  const next = movePoint(baseState(), 1, 0.25, 0.4);

  // Everything the package validates travels with the edit.
  expect(next).toMatchObject({ enabled: true, timeScale: 1 });
  expect(next.shape.points[1]).toEqual({ time: 0.25, value: 0.4 });
  expect(next.shape.mode).toEqual({ type: 'once' });
  expect(next.shape.releasePoint).toBe(1);
});

test('a point is inserted in time order and referenced indexes follow it', () => {
  const state = baseState({ type: 'sustain' });

  const next = addPoint(state, 0.25, 0.4);

  expect(next.shape.points[1]).toEqual({ time: 0.25, value: 0.4 });
  expect(next.shape.points.map((point) => point.time)).toEqual([0, 0.25, 0.5, 1]);
  expect(next.shape.sustainPoint).toBe(2);
  expect(next.shape.releasePoint).toBe(2);
  expect(state.shape.points).toHaveLength(3);
});

test('a point added on a bent segment leaves its shape as it was', () => {
  // How far a segment has moved at fraction `t` of its time.
  const bend = (tension: number, t: number) =>
    (1 - Math.exp(-tension * t)) / (1 - Math.exp(-tension));
  const state = bendSegment(baseState(), 0, 0, 0.3);
  const tension = state.shape.points[0].tension!;

  // A fifth of the way along the first segment, on the line.
  const value = bend(tension, 0.2);
  const { points } = addPoint(state, 0.1, value).shape;

  // The middle of each half is still on the original line.
  expect(value * bend(points[0].tension!, 0.5)).toBeCloseTo(bend(tension, 0.1));
  expect(value + (1 - value) * bend(points[1].tension!, 0.5)).toBeCloseTo(bend(tension, 0.6));
  expect(points[2]).toBe(state.shape.points[1]);
});

test('removing a marked point moves sustain and release to its replacement', () => {
  const state = addPoint(baseState({ type: 'sustain' }), 0.25, 0.4);

  // The inserted point is index 1; sustain and release both moved to 2.
  const next = removePoint(state, 2);

  expect(next.shape.points.map((point) => point.time)).toEqual([0, 0.25, 1]);
  expect(next.shape.sustainPoint).toBe(1);
  expect(next.shape.releasePoint).toBe(1);
});

test('a loop mode survives point edits untouched', () => {
  const state = baseState({ type: 'loop' });

  expect(addPoint(state, 0.25, 0.4).shape.mode).toEqual({ type: 'loop' });
  expect(removePoint(addPoint(state, 0.25, 0.4), 1).shape.mode).toEqual({ type: 'loop' });
});

test('the two endpoint points cannot be removed', () => {
  const state = baseState();

  expect(removePoint(state, 0)).toBe(state);
  expect(removePoint(state, 2)).toBe(state);
});

test('invalid point indexes are ignored', () => {
  const state = baseState();

  expect(removePoint(state, Number.NaN)).toBe(state);
  expect(removePoint(state, 1.5)).toBe(state);
  expect(movePoint(state, -1, 0.25, 0.4)).toBe(state);
  expect(movePoint(state, 3, 0.25, 0.4)).toBe(state);
  expect(movePoint(state, 1.5, 0.25, 0.4)).toBe(state);
});

test('a point is never added on top of an existing point time', () => {
  const state = baseState();

  expect(addPoint(state, 0.5, 0.4)).toBe(state);
  // Clamped onto the last point's time.
  expect(addPoint(state, 5, 0.4)).toBe(state);
});

test('a value snaps to the nearest target within tolerance only', () => {
  expect(snapValue(0.04, [0], 0.06)).toBe(0);
  expect(snapValue(-0.1, [0], 0.06)).toBe(-0.1);
  expect(snapValue(0.45, [0, 0.5], 0.06)).toBe(0.5);
});

test('bending a segment moves its middle and leaves the others alone', () => {
  const state = baseState();
  const middle = (tension: number) => 1 / (1 + Math.exp(-tension / 2));

  // Straight to 0.3 above the middle, on the rising first segment.
  const raised = bendSegment(state, 0, 0, 0.3);
  expect(middle(raised.shape.points[0].tension!)).toBeCloseTo(0.8);
  expect(raised.shape.points[1]).toBe(state.shape.points[1]);

  // Dragging up always raises the line, so a falling segment bends the other way.
  expect(bendSegment(state, 1, 0, 0.3).shape.points[1].tension).toBeLessThan(0);
  expect(bendSegment(state, 0, 0, 5).shape.points[0].tension).toBe(10);
  expect(bendSegment(state, 0, 0, -5).shape.points[0].tension).toBe(-10);
});

test('flat and missing segments do not bend', () => {
  const state = baseState();
  const flat = movePoint(state, 0, 0, 1);
  expect(bendSegment(flat, 0, 0, 0.3)).toBe(flat);
  expect(bendSegment(state, 2, 0, 0.3)).toBe(state);
});
