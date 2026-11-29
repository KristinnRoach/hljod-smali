import { type Component, createSignal, Show } from 'solid-js';
import styles from './Toolbar.module.css';
import type { SamplePlayer } from '@kidlib/web-audio';
import type { InstrumentIdentity } from '@/library/instrumentLibrary';
import { audioBufferToWav } from '@/library/bufferUtils';
import SaveButton from '@/library/SaveButton';
import SampleWaveformFilled from '@/ui/icons/SampleWaveformFilled';
import { ThemeToggle } from '@/ui/ThemeToggle';
import { showToast } from '@/ui/Toast';
import { Toggle } from '@/ui/Toggle';
import InputDeviceSelect from '@/io/InputDeviceSelect';
import OutputDeviceSelect from '@/io/OutputDeviceSelect';
import MidiChannelSelect from '@/io/MidiChannelSelect';
import { audioPipeShown, enableAudioPipe } from '@/audio-pipe/audioPipeSwitches';
import {
  recorderInputDeviceId,
  recorderInputSource,
  setRecorderInputDeviceId,
} from '@/recorder/recorderSettings';

interface ToolbarProps {
  player: SamplePlayer | null;
  sample?: AudioBuffer;
  instrument: InstrumentIdentity | null;
  sampleLoaded: boolean;
  instrumentLoading: boolean;
  sidebarOpen: boolean;
  audioPipeActive: boolean;
  onOpenLibrary: () => void;
  onSaved: (instrument: InstrumentIdentity) => void;
  onSampleRateChange: (sampleRate: number) => Promise<void>;
}

const Toolbar: Component<ToolbarProps> = (props) => {
  const [toolbarOpen, setToolbarOpen] = createSignal(false);

  const downloadSample = () => {
    const sample = props.sample;
    if (!sample) return;

    try {
      const link = document.createElement('a');
      const url = URL.createObjectURL(new Blob([audioBufferToWav(sample)], { type: 'audio/wav' }));
      link.href = url;
      link.download = 'sample.wav';
      // Give the browser time to start the download before releasing the URL.
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      link.click();
    } catch (error) {
      console.error('Failed to download sample:', error);
      showToast('Could not download sample', { kind: 'error' });
    }
  };

  return (
    <div
      class={styles.wrapper}
      classList={{ [styles.open]: toolbarOpen(), [styles.sidebarOpen]: props.sidebarOpen }}
    >
      <button
        type="button"
        title="Toggle Toolbar"
        onClick={() => setToolbarOpen(!toolbarOpen())}
        class={styles.toggle}
      >
        <svg width="20" height="20" stroke="10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 6h18v2H3V6m0 5h18v2H3v-2m0 5h18v2H3v-2Z" />
        </svg>
      </button>

      <div class={styles.controls} classList={{ [styles.open]: toolbarOpen() }}>
        <button
          type="button"
          title="View saved instruments"
          onClick={props.onOpenLibrary}
          class={styles.button}
        >
          <SampleWaveformFilled
            fill={'white'}
            stroke={'white'}
            stroke-width={6}
            width={30}
            height={30}
          />
        </button>

        <SaveButton
          sample={props.sample}
          player={props.player}
          instrument={props.instrument}
          disabled={!props.sampleLoaded}
          class={styles.button}
          onSavedCallback={props.onSaved}
        />

        <button
          type="button"
          class={styles.button}
          title="Download sample"
          aria-label="Download sample"
          disabled={!props.sample || !props.sampleLoaded || props.instrumentLoading}
          onClick={downloadSample}
        >
          <span class={styles.downloadIcon} aria-hidden="true" />
        </button>

        <ThemeToggle class={`${styles.button} ${styles.theme}`} defaultTheme="light" />

        <InputDeviceSelect
          class={`${styles.button} ${styles.deviceSelect}`}
          disabled={recorderInputSource() !== 'audio-input'}
          value={recorderInputDeviceId()}
          onChange={setRecorderInputDeviceId}
        />

        <OutputDeviceSelect
          class={`${styles.button} ${styles.deviceSelect}`}
          disabled={props.audioPipeActive}
          title={
            props.audioPipeActive ? 'DAW output active; turn it off to use this device.' : undefined
          }
        />

        <MidiChannelSelect class={`${styles.button} ${styles.deviceSelect}`} />

        <Show when={audioPipeShown()}>
          <Toggle
            class={styles.button}
            style={{ opacity: props.audioPipeActive ? 1 : 0.5 }}
            aria-label="AudioPipe"
            checked={props.audioPipeActive}
            disabled={!props.player}
            onChange={(on) => void enableAudioPipe(on).catch(() => {})}
          >
            DAW
          </Toggle>
        </Show>

        <label class={`${styles.button} ${styles.sampleRate}`}>
          <span>kHz</span>

          <select
            aria-label="Sample rate"
            title="Temporary sample-rate control; interrupts playback"
            disabled={!props.player || props.instrumentLoading}
            value={props.player?.context.sampleRate ?? 44_100}
            onChange={(event) => void props.onSampleRateChange(Number(event.currentTarget.value))}
            class={styles.sampleRateSelect}
          >
            <option value="44100">44.1</option>
            <option value="48000">48</option>
          </select>
        </label>
      </div>
    </div>
  );
};

export default Toolbar;
