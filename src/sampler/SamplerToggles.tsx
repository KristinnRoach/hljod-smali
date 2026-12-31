import { createEffect, createSignal, type Component, type JSX } from 'solid-js';
import type { SamplePlayer, SamplerParams } from '@kidlib/web-audio';
import { restoreSamplerParamValues, samplerParamValues } from './samplerParamState';
import styles from './SamplerToggles.module.css';
import iconButton from '@/ui/iconButton.module.css';
import tooltip from '@/ui/tooltip';

/**
 * Boolean player controls. One registry for all of them: the package owns the
 * setters, the app owns the label, the default and how the state reads.
 *
 * `render` returns the on-screen state, text or SVG. Which of the two
 * components below draws it is a call-site decision -- SamplerToggle for a
 * labelled switch, SamplerIconToggle for a bare icon button.
 */
type SamplerToggleDescriptor = {
  label: string;
  render: (enabled: boolean) => JSX.Element;
  /**
   * Dim the icon when off. On by default, because most icon toggles draw the
   * same glyph either way and the colour is the only state there is. Set false
   * when `render` already returns a different icon per state -- neither state
   * is "inactive" then, so dimming one misreads it as unavailable.
   */
  dimWhenOff?: boolean;
  /** Custom tooltip explaining the toggle; replaces the native title. */
  tooltip?: string;
} &
  /** Params to set for each state. They are saved and loaded with instruments. */
  (
    | { on: SamplerParams; off: SamplerParams }
    /** Performance controls, not saved. */
    | { defaultValue: boolean; apply: (player: SamplePlayer, enabled: boolean) => void }
  );

const LoopIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 1.6 24 20.747" fill="currentColor">
    <path d="M 1.412 11.973 C 1.412 15.085 3.827 17.616 6.795 17.616 L 6.795 19.026 C 3.048 19.026 0 15.862 0 11.973 C 0 8.084 3.048 4.919 6.795 4.919 L 12.765 4.919 L 10.441 2.597 L 11.44 1.6 L 15.469 5.625 L 11.441 9.651 L 10.441 8.652 L 12.767 6.33 L 6.795 6.33 C 3.827 6.33 1.412 8.861 1.412 11.973 Z M 17.205 4.919 L 17.205 6.33 C 20.173 6.33 22.588 8.861 22.588 11.973 C 22.588 15.085 20.173 17.616 17.205 17.616 L 11.233 17.616 L 13.557 15.294 L 12.559 14.296 L 8.531 18.321 L 12.56 22.347 L 13.559 21.35 L 11.233 19.026 L 17.204 19.026 C 20.952 19.026 24 15.862 24 11.973 C 24 8.084 20.952 4.919 17.205 4.919 Z" />
  </svg>
);

const HoldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="4 0 16 24" fill="currentColor">
    <path d="M 14.667 2 L 20 2 L 20 22 L 14.667 22 L 14.667 2 Z M 4 2 L 9.333 2 L 9.333 22 L 4 22 L 4 2 Z" />
  </svg>
);

const PitchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="4 0 16 24" fill="currentColor">
    <path d="M 12 0 L 12 14.067 C 11.213 13.613 10.307 13.333 9.333 13.333 C 6.387 13.333 4 15.72 4 18.667 C 4 21.613 6.387 24 9.333 24 C 12.28 24 14.667 21.613 14.667 18.667 L 14.667 5.333 L 20 5.333 L 20 0 L 12 0 Z" />
  </svg>
);

const ForwardIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path
      d="M 34.241 44.441 H 47.535 L 44.848 38.728 L 56.716 46.728 L 44.848 54.728 L 47.535 49.016 H 34.241 V 44.441 Z"
      transform="matrix(1, -0.000377, 0.000377, 1, -33.6977, -33.24232)"
    />
  </svg>
);

const ReverseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path
      d="M -34.241 -33.015 H -20.947 L -23.634 -38.728 L -11.766 -30.728 L -23.634 -22.728 L -20.947 -28.441 H -34.241 V -33.015 Z"
      transform="matrix(-1, -0.000377, -0.000377, 1, -10.84163, 44.18786)"
    />
  </svg>
);

const LegatoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g transform="translate(-3.6 -3.6) scale(1.3)">
      <ellipse
        cx="6.72"
        cy="15.6"
        rx="2.64"
        ry="1.92"
        transform="rotate(-20 6.72 15.6)"
        fill="currentColor"
      />
      <rect x="8.76" y="5.28" width="0.72" height="10.32" fill="currentColor" />
      <ellipse
        cx="16.32"
        cy="13.2"
        rx="2.64"
        ry="1.92"
        transform="rotate(-20 16.32 13.2)"
        fill="currentColor"
      />
      <rect x="18.36" y="2.88" width="0.72" height="10.32" fill="currentColor" />
      <path
        d="M 6.24 18.72 Q 12 22.08 17.28 16.32"
        fill="none"
        stroke="currentColor"
        stroke-width="0.84"
        stroke-linecap="round"
      />
    </g>
  </svg>
);

const samplerToggles = {
  timestretch: {
    label: 'Timestretch',
    render: (enabled) => (enabled ? 'Warp' : 'RePitch'),
    // @ts-expect-error ships in the next @kidlib/web-audio
    on: { timestretchMode: 'period' },
    // @ts-expect-error ships in the next @kidlib/web-audio
    off: { timestretchMode: 'off' },
  },
  panDrift: {
    label: 'Pan drift',
    render: (enabled) => (enabled ? '◐' : '○'),
    // @ts-expect-error ships in the next @kidlib/web-audio
    on: { panDrift: true },
    // @ts-expect-error ships in the next @kidlib/web-audio
    off: { panDrift: false },
  },
  feedbackMode: {
    label: 'Feedback mode',
    render: (enabled) => (enabled ? 'Poly' : 'Mono'),
    // @ts-expect-error ships in the next @kidlib/web-audio
    on: { feedbackMode: 'polyphonic' },
    // @ts-expect-error ships in the next @kidlib/web-audio
    off: { feedbackMode: 'monophonic' },
  },
  gainLFOSync: {
    label: 'Amp LFO sync',
    render: (enabled) => (enabled ? 'Sync' : 'Free'),
    // @ts-expect-error ships in the next @kidlib/web-audio
    on: { gainLFOSync: true },
    // @ts-expect-error ships in the next @kidlib/web-audio
    off: { gainLFOSync: false },
  },
  pitchLFOSync: {
    label: 'Pitch LFO sync',
    render: (enabled) => (enabled ? 'Sync' : 'Free'),
    // @ts-expect-error ships in the next @kidlib/web-audio
    on: { pitchLFOSync: true },
    // @ts-expect-error ships in the next @kidlib/web-audio
    off: { pitchLFOSync: false },
  },
  playbackDirection: {
    label: 'Toggle Playback Direction',
    render: (enabled) => (enabled ? <ReverseIcon /> : <ForwardIcon />),
    // @ts-expect-error ships in the next @kidlib/web-audio
    on: { playbackDirection: 'reverse' },
    // @ts-expect-error ships in the next @kidlib/web-audio
    off: { playbackDirection: 'forward' },
    dimWhenOff: false,
  },
  loopLock: {
    label: 'Toggle Loop Locked',
    defaultValue: false,
    render: () => <LoopIcon />,
    apply: (player, enabled) => player.setLoopLocked(enabled),
  },
  pingPong: {
    label: 'Ping-pong loop',
    render: () => '⇄',
    // @ts-expect-error ships in the next @kidlib/web-audio
    on: { loopPingPong: true },
    // @ts-expect-error ships in the next @kidlib/web-audio
    off: { loopPingPong: false },
  },
  startFromLoop: {
    label: 'Start from loop',
    render: () => '⇥',
    // @ts-expect-error ships in the next @kidlib/web-audio
    on: { startFromLoop: true },
    // @ts-expect-error ships in the next @kidlib/web-audio
    off: { startFromLoop: false },
    tooltip: 'Start notes from the loop start instead of the trim start',
  },
  loopUntilRelease: {
    label: 'Loop until release',
    render: () => '↦',
    // @ts-expect-error ships in the next @kidlib/web-audio
    on: { loopUntilRelease: true },
    // @ts-expect-error ships in the next @kidlib/web-audio
    off: { loopUntilRelease: false },
    tooltip: 'Exit the loop on note release and play through to the trim end',
  },
  legato: {
    label: 'Toggle Legato',
    render: () => <LegatoIcon />,
    on: {
      // @ts-expect-error ships in the next @kidlib/web-audio
      legatoMode: 'always',
      legatoGlide: 'legato',
      legatoIntervalMin: -6,
      legatoIntervalMax: 6,
    },
    // @ts-expect-error ships in the next @kidlib/web-audio
    off: { legatoMode: 'off', legatoGlide: 'always' },
  },
  holdLock: {
    label: 'Toggle Hold Locked',
    defaultValue: false,
    render: () => <HoldIcon />,
    apply: (player, enabled) => player.setHoldLocked(enabled),
  },
  pitch: {
    label: 'Toggle Pitch',
    render: () => <PitchIcon />,
    on: { pitchKeytrack: 1 },
    off: { pitchKeytrack: 0 },
  },
} as const satisfies Record<string, SamplerToggleDescriptor>;

type SamplerToggleKey = keyof typeof samplerToggles;

interface SamplerToggleProps {
  param: SamplerToggleKey;
  player: SamplePlayer | null;
  class?: string;
}

/** Descriptor lookup plus the on/off state: from the param store, or local and pushed to the player. */
const useToggle = (props: SamplerToggleProps) => {
  // @ts-expect-error ships in the next @kidlib/web-audio
  const descriptor: SamplerToggleDescriptor = samplerToggles[props.param];

  if ('on' in descriptor) {
    const { on, off } = descriptor;
    const offKeys = Object.keys(off) as (keyof SamplerParams)[];
    return {
      descriptor,
      // Off only when every value matches, so a value between the two shows as on.
      enabled: () => offKeys.some((key) => samplerParamValues()[key] !== off[key]),
      setEnabled: (enabled: boolean) => restoreSamplerParamValues(enabled ? on : off),
    };
  }

  const [enabled, setEnabled] = createSignal(descriptor.defaultValue);

  createEffect(() => {
    const player = props.player;
    if (player) descriptor.apply(player, enabled());
  });

  return { descriptor, enabled, setEnabled };
};

/** Sliding switch with the state written out beside it. */
export const SamplerToggle: Component<SamplerToggleProps> = (props) => {
  const { descriptor, enabled, setEnabled } = useToggle(props);

  return (
    <label
      class={`${styles.toggle} ${enabled() ? styles.enabled : ''} ${props.player ? '' : styles.disabled} ${props.class || ''}`}
      title={descriptor.label}
    >
      <input
        class={styles.input}
        type="checkbox"
        aria-label={descriptor.label}
        checked={enabled()}
        disabled={!props.player}
        onInput={(event) => setEnabled(event.currentTarget.checked)}
      />
      <span class={styles.container} aria-hidden="true">
        <span class={styles.switch} />
      </span>
      <span class={styles.label}>{descriptor.render(enabled())}</span>
    </label>
  );
};

/** Icon button, dimmed when off. */
export const SamplerIconToggle: Component<SamplerToggleProps> = (props) => {
  const { descriptor, enabled, setEnabled } = useToggle(props);

  return (
    <button
      ref={(element) => {
        const text = descriptor.tooltip;
        if (text) tooltip(element, () => ['top', text]);
      }}
      type="button"
      title={descriptor.label}
      aria-label={descriptor.label}
      aria-pressed={enabled()}
      disabled={!props.player}
      class={`${iconButton.button} ${enabled() || descriptor.dimWhenOff === false ? '' : iconButton.off} ${props.player ? '' : iconButton.disabled} ${props.class || ''}`}
      onClick={() => setEnabled(!enabled())}
    >
      {descriptor.render(enabled())}
    </button>
  );
};
