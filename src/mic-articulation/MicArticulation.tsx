import { createEffect, createMemo, createSignal, onCleanup, Show } from 'solid-js';
import { ROOT_NOTES } from '@/io/RootNoteSelect';
import { recorderInputDeviceId } from '@/recorder/recorderSettings';
import { getPlayerAudioContext, samplePlayer } from '@/sampler/samplePlayer';
import { samplerParamValues } from '@/sampler/samplerParamState';
import { showToast } from '@/ui/Toast';
import { articulate, type Mode } from './articulate';
import workletUrl from './transient.worklet.js?url&no-inline';
import styles from './MicArticulation.module.css';

const noteName = (note: number) => ROOT_NOTES[note % 12] + (Math.floor(note / 12) - 1);

export default function MicArticulation() {
  const [enabled, setEnabled] = createSignal(false);
  const [mode, setMode] = createSignal<Mode>('Strum');
  const [threshold, setThreshold] = createSignal(-42);
  const [retrigger, setRetrigger] = createSignal(80);
  const [fade, setFade] = createSignal(200);
  const [spread, setSpread] = createSignal(45);
  const [notes, setNotes] = createSignal<number[]>([]);
  const [level, setLevel] = createSignal(-80);
  const [hits, setHits] = createSignal(0);
  const [detector, setDetector] = createSignal<AudioWorkletNode>();
  const settings = () => ({ threshold: threshold(), retrigger: retrigger() });
  let performanceMode: ReturnType<typeof articulate> | undefined;

  createEffect(() => detector()?.port.postMessage(settings()));

  // Scale the live output, keeping the volume knob and saved instrument intact.
  // The input gain belongs to the sampler's Amp LFO.
  const pressure = createMemo(() => Math.max(0, Math.min(1, (level() - threshold()) / 30)));
  createEffect(() => {
    const player = samplePlayer();
    if (!player || !detector() || mode() !== 'Bow') return;
    const gain = player.output.gain;
    createEffect(() => {
      const target = pressure() * samplerParamValues().volume;
      // Four time constants bring the gain within 2% of the target.
      gain.setTargetAtTime(target, player.now, target > gain.value ? 0.012 : fade() / 4000);
    });
    onCleanup(() => {
      if (!player.disposed) player.setVolume(samplerParamValues().volume);
    });
  });

  createEffect(() => {
    if (!enabled()) return;
    const player = samplePlayer();
    if (!player) {
      setEnabled(false);
      return;
    }
    const context = getPlayerAudioContext(player);
    const deviceId = recorderInputDeviceId();
    let closed = false;
    let source: MediaStreamAudioSourceNode | undefined;
    let node: AudioWorkletNode | undefined;
    let stream: MediaStream | undefined;
    const stopTracks = () => stream?.getTracks().forEach((track) => track.stop());

    onCleanup(() => {
      closed = true;
      source?.disconnect();
      node?.port.close();
      stopTracks();
      performanceMode?.stop();
      performanceMode = undefined;
      setDetector(undefined);
      setLevel(-80);
      setHits(0);
    });

    const fail = (message: string) => {
      if (closed) return;
      setEnabled(false);
      showToast(message, { kind: 'error' });
    };

    const start = async () => {
      await context.resume();
      await context.audioWorklet.addModule(workletUrl);
      if (closed) return;
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          deviceId: deviceId ? { exact: deviceId } : undefined,
          echoCancellation: false,
          autoGainControl: false,
          noiseSuppression: false,
        },
      });
      if (closed) return stopTracks();
      stream.getAudioTracks()[0].onended = () => fail('Microphone disconnected');
      source = context.createMediaStreamSource(stream);
      node = new AudioWorkletNode(context, 'mic-transient', {
        numberOfOutputs: 0,
        processorOptions: settings(),
      });
      node.onprocessorerror = () => fail('Mic detection stopped');
      node.port.onmessage = ({ data }: MessageEvent<{ level: number; strength?: number }>) => {
        if (closed) return;
        setLevel(data.level);
        const current = mode();
        if (current === 'Bow') {
          performanceMode?.bow(pressure(), player.now, fade());
          return;
        }
        if (data.strength === undefined) return;
        setHits((count) => count + 1);
        performanceMode?.trigger(current, data.strength, spread());
      };
      source.connect(node);
      performanceMode = articulate(player, setNotes);
      setDetector(node);
    };

    void start().catch((error) => fail(`Could not start mic: ${error.message}`));
  });

  return (
    <section class={styles.panel} aria-label="Mic articulation">
      <div class={styles.row}>
        <strong>Mic articulation</strong>
        {(['Strum', 'Pluck', 'Bow'] as const).map((choice) => (
          <button
            type="button"
            aria-pressed={mode() === choice}
            onClick={() => {
              if (mode() === choice) return;
              performanceMode?.reset();
              setMode(choice);
            }}
          >
            {choice}
          </button>
        ))}
        <button type="button" disabled={!samplePlayer()} onClick={() => setEnabled(!enabled())}>
          {detector() ? 'Stop mic' : enabled() ? 'Cancel mic' : 'Start mic'}
        </button>
        <Show
          when={detector()}
          fallback={
            <span>
              {enabled() ? 'Connecting…' : 'Use headphones · Select input in the toolbar'}
            </span>
          }
        >
          <div
            class={styles.meter}
            aria-label="Mic level"
            role="meter"
            aria-valuemin={-80}
            aria-valuemax={0}
            aria-valuenow={Math.round(level())}
          >
            <div style={{ width: `${(80 + level()) * 1.25}%` }} />
            <i style={{ left: `${(80 + threshold()) * 1.25}%` }} />
          </div>
          <span>{mode() === 'Bow' ? 'Loop for sustain' : `Hits ${hits()}`}</span>
          <strong>{notes().map(noteName).join(' · ') || 'Hold notes'}</strong>
        </Show>
      </div>
      <Show when={enabled()}>
        <div class={styles.row}>
          <label>
            Threshold
            <input
              type="range"
              min="-75"
              max="-5"
              value={threshold()}
              onInput={(e) => setThreshold(e.currentTarget.valueAsNumber)}
            />
            {threshold()} dB
          </label>
          <Show
            when={mode() !== 'Bow'}
            fallback={
              <label>
                Fade
                <input
                  type="range"
                  min="40"
                  max="800"
                  step="20"
                  value={fade()}
                  onInput={(e) => setFade(e.currentTarget.valueAsNumber)}
                />
                {fade()} ms
              </label>
            }
          >
            <label>
              Retrigger
              <input
                type="range"
                min="15"
                max="300"
                step="5"
                value={retrigger()}
                onInput={(e) => setRetrigger(e.currentTarget.valueAsNumber)}
              />
              {retrigger()} ms
            </label>
          </Show>
          <Show when={mode() === 'Strum'}>
            <label>
              Spread
              <input
                type="range"
                min="0"
                max="180"
                step="5"
                value={spread()}
                onInput={(e) => setSpread(e.currentTarget.valueAsNumber)}
              />
              {spread()} ms
            </label>
          </Show>
        </div>
      </Show>
    </section>
  );
}
