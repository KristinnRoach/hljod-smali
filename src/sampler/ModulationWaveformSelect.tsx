import { For } from 'solid-js';
// @ts-expect-error ships in the next @kidlib/web-audio
import { OSCILLATOR_WAVEFORMS, type OscillatorWaveform } from '@kidlib/web-audio';
import WaveformIcon from '@/ui/icons/WaveformIcon';
import styles from './ModulationWaveformSelect.module.css';

type ModulationWaveformSelectProps = {
  value: OscillatorWaveform;
  onChange: (value: OscillatorWaveform) => void;
};

const LABELS: Record<OscillatorWaveform, string> = {
  sine: 'Sine',
  triangle: 'Triangle',
  sawtooth: 'Saw',
  square: 'Square',
  pulse: 'Pulse',
};

const ModulationWaveformSelect = (props: ModulationWaveformSelectProps) => (
  <div class={styles.container}>
    <WaveformIcon class={styles.icon} waveform={props.value} />
    <select
      aria-label="AM modulation waveform"
      title="Select Modulation Waveform"
      class={styles.select}
      value={props.value}
      onchange={(event) => props.onChange(event.currentTarget.value as OscillatorWaveform)}
    >
      <For each={OSCILLATOR_WAVEFORMS}>
        {(waveform) => (
          <option value={waveform}>
            <WaveformIcon class={styles.icon} waveform={waveform} />
            {LABELS[waveform]}
          </option>
        )}
      </For>
    </select>
  </div>
);

export default ModulationWaveformSelect;
