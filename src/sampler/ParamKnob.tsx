// Generic Solid knob for any SamplePlayer parameter, driven by web-audio's
// samplerParams descriptors. Replaces the per-param web components
// (volume-knob, feedback-knob, ...) from audio-components.
import { Component, createEffect, createSignal, onCleanup, Show } from 'solid-js';

// @ts-expect-error ships in the next @kidlib/web-audio
import type { NumberParamDescriptor, SamplePlayer } from '@kidlib/web-audio';

import {
  appParams,
  type NumberParamKey,
  samplerParamValues,
  setSamplerParamValue,
  loopDurationLocked,
  setLoopDurationLocked,
  zoomScaledParams,
  setZoomScaledParams,
} from './samplerParamState';
import SolidKnob from '@/ui/SolidKnob';
import { Toggle } from '@/ui/Toggle';

import styles from './ParamKnob.module.css';

/** `grainLoop` is on/off, but sits in a row of knobs until the redesign. */
type KnobParam = NumberParamKey | 'grainLoop';

const knobDescriptor = (param: KnobParam): NumberParamDescriptor => {
  const descriptor = appParams[param];
  if (descriptor.kind === 'number') return descriptor;
  const { label, format, defaultValue } = descriptor;
  return {
    kind: 'number',
    label,
    min: 0,
    max: 1,
    step: 1,
    defaultValue: Number(defaultValue),
    // @ts-expect-error ships in the next @kidlib/web-audio
    format: (v, duration) => format?.(v >= 0.5, duration) ?? '',
  };
};

interface ParamKnobProps {
  param: KnobParam;
  player: SamplePlayer | null;
  label?: string;
  size?: number;
  step?: number;
  fineStep?: number;
  class?: string;
  layout?: 'row' | 'column';
  showZoomToggle?: boolean;
  minAllowed?: () => number;
  maxAllowed?: () => number;
  /** Adds friction near this value and a detent that must be pushed through to cross it. */
  detentAt?: () => number;
}

const FRICTION_ZONE = 0.4; // normalized distance where resistance starts
const MIN_GAIN = 0.08; // slowest movement right at the detent
const DETENT_PUSH = 0.2; // extra travel needed to break through the detent

const ParamKnob: Component<ParamKnobProps> = (props) => {
  const desc = knobDescriptor(props.param);
  const [sampleDuration, setSampleDuration] = createSignal(0);
  const value = () => Number(samplerParamValues()[props.param]);

  let detentPush = 0;
  const resist = (current: number, requested: number, detent: number) => {
    const delta = requested - current;
    const gap = detent - current;
    if (gap === 0) {
      detentPush += Math.abs(delta);
      if (detentPush < DETENT_PUSH) return current;
      detentPush = 0;
      return requested;
    }
    detentPush = 0;
    const scaled = delta * Math.max(MIN_GAIN, Math.min(1, Math.abs(gap) / FRICTION_ZONE));
    const crosses = Math.sign(scaled) === Math.sign(gap) && Math.abs(scaled) >= Math.abs(gap);
    return crosses ? detent : current + scaled;
  };

  const handleChange = (requestedValue: number) => {
    if (props.detentAt && !(props.param === 'loopStart' && loopDurationLocked())) {
      requestedValue = resist(value(), requestedValue, props.detentAt());
    }
    // @ts-expect-error ships in the next @kidlib/web-audio
    if (props.param === 'grainLoop') setSamplerParamValue('grainLoop', requestedValue >= 0.5);
    else setSamplerParamValue(props.param, requestedValue);
  };

  // On player ready, track the loaded sample's duration for the seconds
  // readout of normalized params. These listeners must not be recreated when
  // the knob value changes.
  createEffect(() => {
    const player = props.player;
    if (!player) return;

    const unsubscribe: Array<() => void> = [];

    setSampleDuration(player.sampleDuration);
    unsubscribe.push(
      player.onMessage('sample:loaded', (msg: any) => setSampleDuration(msg.durationSeconds)),
    );

    onCleanup(() => unsubscribe.forEach((stop) => stop()));
  });

  const label = () => props.label ?? desc.label ?? props.param;
  const format = desc.format ?? ((v: number, _duration: number) => v.toFixed(2));
  const readout = () => format(value(), sampleDuration());

  return (
    <div
      data-param={props.param}
      data-layout={props.layout}
      class={`${styles.knobContainer} ${props.class ?? ''}`}
    >
      <div class={styles.knobLabel}>{label()}</div>
      <SolidKnob
        label={label()}
        value={value()}
        min={desc.min}
        max={desc.max}
        defaultValue={desc.defaultValue}
        size={props.size}
        step={props.step || desc.step}
        fineStep={props.fineStep}
        curve={desc.curve}
        allowedValues={desc.allowedValues}
        onChange={handleChange}
      />
      <span class={styles.knobValue}>{readout()}</span>
      <Show when={props.param === 'loopDuration'}>
        <Toggle
          aria-label="Lock loop duration"
          title="Keep duration when moving Start"
          checked={loopDurationLocked()}
          onChange={setLoopDurationLocked}
        >
          <span aria-hidden="true">{loopDurationLocked() ? '🔒' : '🔓'}</span>
        </Toggle>
      </Show>
      <Show when={props.showZoomToggle}>
        <Toggle
          aria-label={`${props.param} follow zoom`}
          title="Follow zoom"
          checked={zoomScaledParams().includes(props.param as NumberParamKey)}
          onChange={(checked) => {
            // ponytail: TEMP loopStart toggle drives loopEnd too while the loopEnd knob is hidden
            const targets: NumberParamKey[] =
              props.param === 'loopStart'
                ? ['loopStart', 'loopEnd']
                : [props.param as NumberParamKey];
            setZoomScaledParams((keys) => [
              ...keys.filter((key) => !targets.includes(key)),
              ...(checked ? targets : []),
            ]);
          }}
        >
          <span class={styles.zoomSyncToggle} aria-hidden="true">
            <span class={styles.zoomIcon}>⌕</span>{' '}
            <span class={styles.lockIcon}>
              {zoomScaledParams().includes(props.param as NumberParamKey) ? '🔒' : '🔓'}
            </span>
          </span>
        </Toggle>
      </Show>
    </div>
  );
};

export default ParamKnob;
