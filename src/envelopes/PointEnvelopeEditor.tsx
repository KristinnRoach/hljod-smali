import {
  For,
  createEffect,
  createSignal,
  onCleanup,
  onMount,
  untrack,
  type Component,
} from 'solid-js';
import {
  addPoint,
  bendSegment,
  movePoint,
  removePoint,
  snapValue,
  type EnvelopeAxis,
} from './envelopeState';
import { sampleEnvelopeShape, type EnvelopeConfig } from '@kidlib/web-audio';
import styles from './PointEnvelopeEditor.module.css';
import type { PlotDimensions } from '@/ui/Plot';

export interface PointEnvelopeEditorProps {
  dimensions: PlotDimensions;
  state: EnvelopeConfig;
  onChange: (state: EnvelopeConfig) => void;
  /** Range and snap values of the vertical axis. */
  axis: EnvelopeAxis;
  /** Whether double-click/tap may add and remove points. Defaults to true. */
  allowAddRemovePoints?: boolean;
  /** Change this value to cancel an in-progress drag. */
  resetToken?: unknown;
}

const HANDLE = 10;
/** On-screen distance within which a point snaps to one of the axis' snap values. */
const SNAP_PX = 6;

interface DragState {
  pointerId: number;
  /** The dragged point, or the point before the bent segment. */
  pointIndex: number;
  maxTime: number;
  /** Set while Alt-dragging a segment: where its bend started. */
  bend?: { clientY: number; tension: number };
}

/** Controlled editor for the multi-breakpoint envelope shape. */
export const PointEnvelopeEditor: Component<PointEnvelopeEditorProps> = (props) => {
  const [drag, setDrag] = createSignal<DragState | null>(null);
  let svg: SVGSVGElement | undefined;

  const canAddRemovePoints = () => props.allowAddRemovePoints !== false;

  const stateMaxTime = () => props.state.shape.points.at(-1)?.time || 1;
  // Keep the viewport fixed for the duration of a drag. In particular, moving
  // the final point must not also move the coordinate system under the pointer.
  const maxTime = () => drag()?.maxTime ?? stateMaxTime();
  const range = () => props.axis.range;
  const toX = (time: number) => (time / maxTime()) * props.dimensions.width;
  const toY = (value: number) => {
    const [min, max] = range();
    const span = max - min || 1;
    return props.dimensions.height * (1 - (value - min) / span);
  };

  const cancelDrag = () => {
    const pointerId = untrack(drag)?.pointerId;
    setDrag(null);
    if (svg && pointerId !== undefined && svg.hasPointerCapture(pointerId)) {
      svg.releasePointerCapture(pointerId);
    }
  };

  createEffect(() => {
    void props.resetToken;
    cancelDrag();
  });
  onCleanup(cancelDrag);

  // The svg itself takes no pointer input, so layers below stay usable. Empty
  // space belongs to the shared plot container, which also sees point events.
  onMount(() => {
    const container = svg!.parentElement!;
    container.addEventListener('dblclick', onDoubleClick);
    // Capture, so Alt-drag wins over the layers below and the waveform's own panning.
    container.addEventListener('pointerdown', onSegmentPointerDown, true);
    onCleanup(() => {
      container.removeEventListener('dblclick', onDoubleClick);
      container.removeEventListener('pointerdown', onSegmentPointerDown, true);
    });
  });

  const fromEvent = (event: Pick<PointerEvent, 'clientX' | 'clientY'>) => {
    const rect = svg!.getBoundingClientRect();
    const [min, max] = range();
    const value = min + (1 - (event.clientY - rect.top) / rect.height) * (max - min);
    return {
      time: ((event.clientX - rect.left) / rect.width) * maxTime(),
      value: snapValue(value, props.axis.snapTo, (SNAP_PX / rect.height) * (max - min)),
    };
  };

  const pointIndexFromTarget = (target: EventTarget | null) => {
    const pointElement = target instanceof Element ? target.closest('[data-point]') : null;
    if (!pointElement) return null;

    const value = pointElement.getAttribute('data-point');
    const index = Number(value);
    if (value === null || !Number.isInteger(index) || index < 0) {
      console.error('PointEnvelopeEditor: point handle has an invalid data-point attribute', value);
      return undefined;
    }
    return index;
  };

  // ponytail: the browser's own double-click detection (timing, movement
  // tolerance, per-device tuning) replaces a hand-rolled tap tracker.
  const onDoubleClick = (event: MouseEvent) => {
    if (!canAddRemovePoints() || event.altKey) return;
    // Pointer capture during the drag retargets the compat mouse events to the
    // svg, so event.target no longer names the handle under the cursor.
    const hit = document.elementFromPoint(event.clientX, event.clientY);
    const pointIndex = pointIndexFromTarget(hit);
    if (pointIndex === undefined) return;
    if (pointIndex !== null) {
      const next = removePoint(props.state, pointIndex);
      if (next !== props.state) props.onChange(next);
      return;
    }
    // Only empty plot space adds a point; other layers' handles keep their gestures.
    if (hit !== event.currentTarget) return;

    const { time, value } = fromEvent(event);
    props.onChange(addPoint(props.state, time, value, range()));
  };

  const onPointerMove = (event: PointerEvent) => {
    const activeDrag = drag();
    if (!activeDrag || event.pointerId !== activeDrag.pointerId) return;
    const { bend, pointIndex } = activeDrag;
    if (bend) {
      const [min, max] = range();
      const deltaValue =
        ((bend.clientY - event.clientY) / svg!.getBoundingClientRect().height) * (max - min);
      const next = bendSegment(props.state, pointIndex, bend.tension, deltaValue);
      if (next !== props.state) props.onChange(next);
      return;
    }
    const { time, value } = fromEvent(event);
    const next = movePoint(props.state, pointIndex, time, value, range());
    if (next !== props.state) props.onChange(next);
  };

  const endDrag = (event: PointerEvent) => {
    if (event.pointerId === drag()?.pointerId) cancelDrag();
  };

  const onPointerDown = (event: PointerEvent) => {
    if (!event.isPrimary || event.button !== 0) return;
    const pointIndex = pointIndexFromTarget(event.target);
    if (pointIndex === null || pointIndex === undefined) return;
    setDrag({ pointerId: event.pointerId, pointIndex, maxTime: stateMaxTime() });
    svg!.setPointerCapture(event.pointerId);
  };

  /** Alt-drag anywhere above or below a segment bends it. */
  const onSegmentPointerDown = (event: PointerEvent) => {
    if (!event.altKey || !event.isPrimary || event.button !== 0) return;
    if (pointIndexFromTarget(event.target) !== null) return;
    const { time } = fromEvent(event);
    const { points } = props.state.shape;
    const pointIndex = points.findIndex(
      (point, index) => time >= point.time && time < (points[index + 1]?.time ?? -Infinity),
    );
    if (pointIndex === -1) return;
    event.stopImmediatePropagation();
    event.preventDefault();
    setDrag({
      pointerId: event.pointerId,
      pointIndex,
      maxTime: stateMaxTime(),
      bend: { clientY: event.clientY, tension: points[pointIndex].tension ?? 0 },
    });
    svg!.setPointerCapture(event.pointerId);
  };

  const pointRole = (index: number) => {
    const isSustain =
      props.state.shape.mode.type === 'sustain' && index === props.state.shape.sustainPoint;
    const isRelease = index === props.state.shape.releasePoint;
    if (isSustain && isRelease) return 'sustain-release';
    if (isSustain) return 'sustain';
    if (isRelease) return 'release';
    return 'normal';
  };

  const pointLabel = (index: number) => {
    const role = pointRole(index);
    if (role === 'sustain-release') return `Point ${index}: sustain and release`;
    if (role === 'sustain') return `Point ${index}: sustain`;
    if (role === 'release') return `Point ${index}: release`;
    return `Point ${index}`;
  };

  return (
    <svg
      ref={svg}
      class={`${styles.svg} ${drag() ? styles.dragging : ''}`}
      viewBox={`0 0 ${props.dimensions.width} ${props.dimensions.height}`}
      preserveAspectRatio="none"
      width={props.dimensions.width}
      height={props.dimensions.height}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
    >
      <For each={props.axis.snapTo}>
        {(value) => (
          <line
            class={styles.snapLine}
            x1={0}
            x2={props.dimensions.width}
            y1={toY(value)}
            y2={toY(value)}
            vector-effect="non-scaling-stroke"
          />
        )}
      </For>
      <polyline
        class={styles.envelopePath + ' ' + styles.fillArea}
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        vector-effect="non-scaling-stroke"
        points={sampleEnvelopeShape(props.state.shape.points)
          .map((point) => `${toX(point.time)},${toY(point.value)}`)
          .join(' ')}
      />
      <For each={props.state.shape.points}>
        {(point, index) => (
          <rect
            class={styles.point}
            data-point={index()}
            data-role={pointRole(index())}
            x={toX(point.time) - HANDLE / 2}
            y={toY(point.value) - HANDLE / 2}
            width={HANDLE}
            height={HANDLE}
            vector-effect="non-scaling-stroke"
          >
            <title>{pointLabel(index())}</title>
          </rect>
        )}
      </For>
    </svg>
  );
};

export default PointEnvelopeEditor;
