import { createEffect, createSignal, onCleanup } from 'solid-js';
import {
  createAudioRecorder,
  type AudioRecorderState,
  type Recorder,
  type RecorderInput,
  type SamplePlayer,
} from '@kidlib/web-audio';
import {
  recorderInputDeviceId,
  recorderInputSource,
  recorderThreshold,
  setRecorderInputDeviceId,
  setRecorderThreshold,
} from './recorderSettings';
import { getPlayerAudioContext } from '@/sampler/samplePlayer';

export type SampleRecorder = ReturnType<typeof createSampleRecorder>;

export type LoadTake = (
  take: AudioBuffer,
  options: Parameters<SamplePlayer['loadAudio']>[1],
) => Promise<unknown>;

/** Preprocessing for recorded takes. Empty means the library defaults (full chain). */
const RECORDING_PREPROCESS: Parameters<SamplePlayer['loadAudio']>[1] = {};

const input = (player: SamplePlayer): RecorderInput => {
  if (recorderInputSource() === 'resample') return { type: 'audio-node', node: player.output };
  if (recorderInputSource() === 'share')
    return { type: 'display', options: { video: { displaySurface: 'monitor' } } }; // displaySurface: 'monitor'| 'window' | 'browser'
  return { type: 'microphone', deviceId: recorderInputDeviceId() || undefined };
};

/** Runs with the chosen input. A stored device that is gone is forgotten for the default one. */
const withInput = async <T>(
  player: SamplePlayer,
  run: (input: RecorderInput) => Promise<T>,
): Promise<T> => {
  const chosen = input(player);
  const usedDeviceId = chosen.type === 'microphone' ? chosen.deviceId : undefined;
  try {
    return await run(chosen);
  } catch (error) {
    const deviceGone = (error as Error | undefined)?.name === 'OverconstrainedError';
    if (!deviceGone || !usedDeviceId || recorderInputDeviceId() !== usedDeviceId) throw error;
    setRecorderInputDeviceId('');
    return run(input(player));
  }
};

const WAVE_POINTS = 48;

/** Downsamples a take to WAVE_POINTS peaks from its first channel. */
const wavePeaks = (buffer: AudioBuffer) => {
  const samples = buffer.getChannelData(0);
  const stride = Math.max(1, Math.floor(samples.length / WAVE_POINTS));
  return Array.from({ length: WAVE_POINTS }, (_, x) => {
    let peak = 0;
    // ponytail: every 4th sample is plenty for a 48-point overview.
    for (let i = x * stride; i < Math.min(samples.length, (x + 1) * stride); i += 4) {
      peak = Math.max(peak, Math.abs(samples[i]));
    }
    return peak;
  });
};

/**
 * Records takes and hands each one to `loadTake`. Call inside a component.
 * Esc discards a pending, armed or running take.
 */
export const createSampleRecorder = (getPlayer: () => SamplePlayer | null, loadTake: LoadTake) => {
  const [state, setState] = createSignal<AudioRecorderState>('IDLE');
  // What the last arm used. Kept out of storage: it can be the Recorder's default for one input.
  const [armedThreshold, setArmedThreshold] = createSignal<number>();
  const threshold = () => recorderThreshold() ?? armedThreshold();
  const [peak, setPeak] = createSignal(-Infinity);
  const [measuring, setMeasuring] = createSignal(false);
  const [take, setTake] = createSignal<AudioBuffer | null>(null);
  // Peak amplitudes (0-1): live while recording, then the whole take.
  const [wave, setWave] = createSignal<number[]>([]);
  let recorder: Recorder | null = null;
  const busy = () => state() === 'REQUESTING_INPUT' || state() === 'FINALIZING';

  // One recorder per player: a new player disposes the old recorder and any take.
  createEffect(() => {
    const player = getPlayer();
    if (!player) return;
    const rec = createAudioRecorder(getPlayerAudioContext(player));
    recorder = rec;
    rec.onMessage('state-change', ({ state }) => {
      setState(state);
      if (state === 'RECORDING') setWave([]);
      if (state === 'IDLE') setPeak(-Infinity);
    });
    rec.onMessage('record:armed', ({ thresholdDb }) => setArmedThreshold(thresholdDb));
    rec.onMessage('record:level', ({ peakDb }) => {
      setPeak(peakDb);
      if (rec.state === 'RECORDING')
        setWave((values) => [...values.slice(1 - WAVE_POINTS), 10 ** (peakDb / 20)]);
    });
    // Fires for clicked and silence-stopped takes alike.
    rec.onMessage('record:stop', ({ buffer }) => {
      setTake(buffer);
      setWave(wavePeaks(buffer));
      if (!player.disposed) void loadTake(buffer, RECORDING_PREPROCESS);
    });
    rec.onMessage('record:error', ({ error }) => console.error('Recording failed:', error));
    onCleanup(() => {
      rec.dispose();
      if (recorder === rec) recorder = null;
      setState('IDLE');
      setPeak(-Infinity);
      setTake(null);
      setWave([]);
    });
  });

  /** Idle arms, armed starts now, recording stops. */
  const pressRecord = async () => {
    const player = getPlayer();
    const rec = recorder;
    if (!rec || !player) return;
    try {
      switch (rec.state) {
        case 'IDLE':
        case 'MONITORING':
          await withInput(player, (input) =>
            rec.arm({
              input,
              startThresholdDb: threshold(),
              stopOnSilence: true,
              metering: true,
            }),
          );
          break;
        case 'ARMED':
          await rec.start();
          break;
        case 'RECORDING':
          await rec.stop();
      }
    } catch (error) {
      console.error('Recording failed:', error);
    }
  };

  /** Applies to the next take, and to an armed one right away. */
  const setThresholdDb = (value: number) => {
    setRecorderThreshold(value);
    if (recorder?.state === 'ARMED') recorder.setStartThresholdDb(value);
  };

  /** Sets the threshold from the room's noise floor. Esc cancels. */
  const measure = async () => {
    const player = getPlayer();
    const rec = recorder;
    if (!rec || !player || measuring()) return;
    setMeasuring(true);
    try {
      const result = await withInput(player, (input) => rec.measureNoiseFloor({ input }));
      if (result) setThresholdDb(Math.round(result.startThresholdDb));
    } catch (error) {
      console.error('Measuring noise floor failed:', error);
    } finally {
      setMeasuring(false);
    }
  };

  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') recorder?.cancel();
  };
  document.addEventListener('keydown', handleEscape);
  onCleanup(() => document.removeEventListener('keydown', handleEscape));

  return {
    state,
    busy,
    threshold,
    peak,
    measuring,
    take,
    wave,
    pressRecord,
    setThresholdDb,
    measure,
  };
};
