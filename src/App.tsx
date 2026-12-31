// src/App.tsx
import { Component, onMount, createSignal, createMemo, onCleanup, Show } from 'solid-js';

import { keymaps, DEFAULT_KEYMAP_KEY, samplerParams, type KeymapKey } from '@kidlib/web-audio';
import ParamKnob from '@/sampler/ParamKnob';
import { bindSamplerParams } from '@/sampler/bindSamplerParams';
import Toolbar from '@/toolbar/Toolbar';

import { handleExpandCollapseClick } from '@/lib/expandCollapse';
import { showToast, ToastViewport } from '@/ui/Toast';
import { oneOf, persistedSignal } from '@/lib/persistedSignal';
import { fitZoom } from '@/lib/fitZoom';
import { useFileDrop } from '@/lib/useFileDrop';
import { useMidi } from '@/io/useMidi';
import SequenceControls, { sequenceShown } from '@/sequence/SequenceControls';
import PitchyTuner from '@/tuner/PitchyTuner';
import { registerWebmcpTools } from '@/webmcp/registerWebmcpTools';
import type { InstrumentSummary } from '@/library/instrumentLibrary';
import {
  samplerParamValues,
  setSamplerParamValue,
  snapshotSamplerParamValues,
  scaleSamplerParamRange,
  zoomScaledParams,
} from '@/sampler/samplerParamState';

import Sidebar from '@/ui/Sidebar';
import Accordion from '@/ui/Accordion';
import InstrumentListSection from '@/library/InstrumentListSection';
import RowCollapseIcons from '@/ui/RowCollapseIcons';
import AudioPipePanel from '@/audio-pipe/AudioPipePanel';
import { createAudioPipe } from '@/audio-pipe/createAudioPipe';
import { SamplerToggle, SamplerIconToggle } from '@/sampler/SamplerToggles';
import EnvelopeControls from '@/envelopes/EnvelopeControls';
import PointEnvelopeEditor from '@/envelopes/PointEnvelopeEditor';
import { createEnvelopeEditor } from '@/envelopes/createEnvelopeEditor';
import AudioWaveform from '@/ui/AudioWaveform';
import Plot from '@/ui/Plot';
import { createWaveformZoom } from '@/ui/createWaveformZoom';
import KeymapSelect from '@/io/KeymapSelect';
import PianoKeyboard from '@/io/PianoKeyboard';
import RootNoteSelect, { ROOT_NOTES, type RootNote } from '@/io/RootNoteSelect';
import SamplerStatus from '@/sampler/SamplerStatus';
import {
  MAX_OCTAVE_OFFSET,
  MIN_OCTAVE_OFFSET,
  useComputerKeyboard,
} from '@/io/useComputerKeyboard';
import SampleControls from '@/sampler/SampleControls';
import RecordControls from '@/recorder/RecordControls';
import ModulationWaveformSelect from '@/sampler/ModulationWaveformSelect';
import { TrimRange, LoopRange } from '@/sampler/SampleRanges';
import SamplePlayheads from '@/sampler/SamplePlayheads';
import { samplePlayer, getSamplePlayer } from '@/sampler/samplePlayer';
import { createSampler } from '@/sampler/createSampler';

const App: Component = () => {
  bindSamplerParams(samplePlayer);
  const plotDimensions = { width: 575, height: 200 };
  let waveformViewport: SVGSVGElement | undefined;
  const waveformZoom = createWaveformZoom({
    viewport: () => waveformViewport,
    onChange: (next, previous) => scaleSamplerParamRange(zoomScaledParams(), previous, next),
    sampleCount: () => sampler.currentSample()?.length,
  });
  const clampAmOctaveOffset = (raw: number) =>
    Math.max(
      samplerParams.amModOctaveOffset.min,
      Math.min(samplerParams.amModOctaveOffset.max, Math.round(raw)),
    );

  const envelope = createEnvelopeEditor(samplePlayer);
  const audioPipe = createAudioPipe(() => samplePlayer()?.output, getSamplePlayer);

  const [sidebarOpen, setSidebarOpen] = createSignal(false);
  const [sidebarSection, setSidebarSection] = createSignal<'menu' | 'instruments'>('instruments');
  const [keymapKey, setKeymapKey] = persistedSignal<KeymapKey>(
    'keyboard:keymap',
    DEFAULT_KEYMAP_KEY,
    oneOf(Object.keys(keymaps) as KeymapKey[]),
  );
  const [keyboardOctaveOffset, setKeyboardOctaveOffset] = persistedSignal(
    'keyboard:octave-offset',
    0,
    (stored) =>
      typeof stored === 'number' &&
      Number.isInteger(stored) &&
      stored >= MIN_OCTAVE_OFFSET &&
      stored <= MAX_OCTAVE_OFFSET
        ? stored
        : undefined,
  );
  const [rootNote, setRootNote] = persistedSignal<RootNote>(
    'keyboard:root-note',
    'C',
    oneOf(ROOT_NOTES),
  );

  // Root note is a local MIDI offset on the keymap. Tuning stays in transpose and fineTune.
  const keymap = createMemo(() => {
    const offset = ROOT_NOTES.indexOf(rootNote());
    return Object.fromEntries(
      Object.entries(keymaps[keymapKey()]).map(([code, note]) => [code, note + offset]),
    );
  });

  const computerKeyboard = useComputerKeyboard({
    player: samplePlayer,
    keymap,
    octaveOffset: keyboardOctaveOffset,
    setOctaveOffset: setKeyboardOctaveOffset,
  });

  const sampler = createSampler({
    keyboardLoopEnabled: computerKeyboard.loopEnabled,
    releasePressedNotes: computerKeyboard.releasePressedNotes,
    onSampleLoaded: waveformZoom.resetViewport,
  });

  const handleInstrumentSelect = async (summary: InstrumentSummary) => {
    if (await sampler.loadLibraryInstrument(summary)) setSidebarOpen(false);
  };

  // Drop an audio file anywhere on the page to load it.
  const draggingFiles = useFileDrop((files) => {
    if (files.length > 1) showToast('Drop one sample at a time', { kind: 'error' });
    else if (files[0]) void sampler.loadFile(files[0]);
  });
  useMidi(getSamplePlayer);

  onMount(() => {
    const unregisterWebmcpTools = registerWebmcpTools(() => {
      const player = samplePlayer();
      return {
        ready: sampler.sampleLoaded() && !sampler.instrumentLoading() && !sampler.samplerError(),
        loading: sampler.instrumentLoading(),
        error: sampler.samplerError(),
        audioContextState: player?.context.state ?? null,
        sampleDurationSeconds: player?.sampleDuration ?? null,
        activeInstrument: sampler.activeInstrument(),
        params: snapshotSamplerParamValues(),
      };
    });
    onCleanup(unregisterWebmcpTools);
  });

  return (
    <>
      <ToastViewport />
      <div class="drop-overlay" classList={{ __active: draggingFiles() }} aria-hidden="true">
        Drop audio files to load
      </div>
      <div class="content-wrapper">
        <Sidebar
          isOpen={sidebarOpen()}
          onClose={() => setSidebarOpen(false)}
          title="Instrument Library"
        >
          <Accordion
            sections={[
              {
                id: 'instruments',
                title: '',
                content: (
                  <InstrumentListSection
                    onInstrumentSelect={handleInstrumentSelect}
                    loadedRef={sampler.loadedRef()}
                    onInstrumentDeleted={sampler.markDeleted}
                  />
                ),
              },
            ]}
            openSectionId={sidebarSection()}
            onSectionChange={setSidebarSection}
          />
        </Sidebar>

        <div class="sampler-w-toolbar" ref={fitZoom}>
          <Toolbar
            player={samplePlayer()}
            sample={sampler.currentSample()}
            instrument={sampler.activeInstrument()}
            sampleLoaded={sampler.sampleLoaded()}
            instrumentLoading={sampler.instrumentLoading()}
            sidebarOpen={sidebarOpen()}
            audioPipeActive={audioPipe.active()}
            onOpenLibrary={() => {
              setSidebarSection('instruments');
              setSidebarOpen(true);
            }}
            onSaved={sampler.markSaved}
            onSampleRateChange={sampler.setSampleRate}
          />

          <div
            class="control-grid"
            id="sampler-container"
            onClick={(event) => handleExpandCollapseClick(event.currentTarget, event.target)}
          >
            <fieldset class="control-group env-group">
              <legend class="expandable-legend">Envelopes</legend>
              <div class="expandable-content">
                <EnvelopeControls
                  envId={envelope.envId()}
                  envIds={envelope.envIds()}
                  state={envelope.state()}
                  sampleDuration={envelope.sampleDuration()}
                  durationRatio={envelope.durationRatio()}
                  onIdChange={envelope.setEnvId}
                  onUpdate={envelope.update}
                  onDurationRatioChange={envelope.setDurationRatio}
                  onReset={envelope.reset}
                />
                <div class="waveform-plot">
                  <Plot dimensions={plotDimensions} ref={waveformZoom.attach}>
                    <AudioWaveform
                      dimensions={plotDimensions}
                      ref={(element) => (waveformViewport = element)}
                      buffer={sampler.currentSample()}
                      start={waveformZoom.range().start}
                      end={waveformZoom.range().end}
                    >
                      <TrimRange />
                      <LoopRange />
                    </AudioWaveform>
                    <Show when={envelope.enabledState()}>
                      {(state) => (
                        <PointEnvelopeEditor
                          dimensions={plotDimensions}
                          state={state()}
                          onChange={envelope.commit}
                          axis={envelope.axis()}
                          resetToken={envelope.resetToken()}
                        />
                      )}
                    </Show>
                    <SamplePlayheads
                      start={waveformZoom.range().start}
                      end={waveformZoom.range().end}
                      distinguishVoices
                    />
                  </Plot>
                  <Show when={waveformZoom.range().end - waveformZoom.range().start < 1}>
                    <button
                      type="button"
                      class="waveform-zoom-reset"
                      aria-label="Reset waveform zoom"
                      onClick={waveformZoom.reset}
                    >
                      <span class="zoom-icon">⌕</span> ↺
                    </button>
                  </Show>
                </div>
                {/* ponytail: waveform knob row; grain ear-test knobs live here until the redesign. */}
                <div class="waveform-knobs">
                  {/* Ear test for web-audio grain controls. */}
                  <ParamKnob
                    param="grainMix"
                    label="GrainMix"
                    size={30}
                    class="compact-knob"
                    player={samplePlayer()}
                  />
                  <ParamKnob
                    param="grainDensity"
                    label="Density"
                    size={30}
                    class="compact-knob"
                    player={samplePlayer()}
                  />
                  <ParamKnob
                    param="grainStartRandom"
                    label="Scatter"
                    size={30}
                    class="compact-knob"
                    player={samplePlayer()}
                  />
                  <ParamKnob
                    param="grainSize"
                    label="Size"
                    size={30}
                    class="compact-knob"
                    player={samplePlayer()}
                  />
                  <ParamKnob
                    param="grainShape"
                    label="Shape"
                    size={30}
                    class="compact-knob"
                    player={samplePlayer()}
                  />
                  <ParamKnob
                    param="grainLoop"
                    label="Loop"
                    size={30}
                    class="compact-knob"
                    player={samplePlayer()}
                  />
                  <ParamKnob
                    param="grainPitch"
                    label="Pitch"
                    size={30}
                    class="compact-knob"
                    player={samplePlayer()}
                  />
                  <ParamKnob
                    param="grainDetune"
                    label="Detune"
                    size={30}
                    class="compact-knob"
                    player={samplePlayer()}
                  />
                  <ParamKnob
                    param="grainSpread"
                    label="Spread"
                    size={30}
                    class="compact-knob"
                    player={samplePlayer()}
                  />
                </div>
              </div>
            </fieldset>

            <SampleControls
              player={samplePlayer()}
              sampleLoaded={sampler.sampleLoaded()}
              onFile={sampler.loadFile}
            />

            <RecordControls player={samplePlayer()} loadTake={sampler.loadRecordedSample} />

            <fieldset id="space-group" class="control-group space-group">
              <legend class="expandable-legend">Space</legend>
              <div class="expandable-content knob-grid">
                <ParamKnob param="dryWet" player={samplePlayer()} />
                <ParamKnob param="reverbSend" label="Reverb" player={samplePlayer()} />
                <ParamKnob param="reverbSize" label="Size" player={samplePlayer()} />
                <ParamKnob param="delaySend" label="Delay" player={samplePlayer()} />
                <ParamKnob param="delayTime" label="Time" player={samplePlayer()} />
                <ParamKnob param="delayFeedback" label="Feedback" player={samplePlayer()} />
              </div>
            </fieldset>

            <fieldset class="control-group filter-group">
              <legend class="expandable-legend">Filters</legend>
              <div class="expandable-content knob-grid">
                {/* @ts-expect-error ships in the next @kidlib/web-audio */}
                <ParamKnob param="voiceHighpassFilter" player={samplePlayer()} />
                {/* @ts-expect-error ships in the next @kidlib/web-audio */}
                <ParamKnob param="voiceLowpassFilter" player={samplePlayer()} />
              </div>
            </fieldset>

            <fieldset class="control-group tune-group">
              <legend class="expandable-legend">Tune</legend>
              <div class="expandable-content flex-col">
                <div class="flex-row">
                  <ParamKnob param="transpose" step={1} fineStep={0.01} player={samplePlayer()} />
                  <ParamKnob param="fineTune" player={samplePlayer()} />
                </div>
                <button class="crop-button" onClick={sampler.commitPitch}>
                  Commit
                </button>
                {/* Keyed: a sample-rate change replaces the player and its context. */}
                <Show when={samplePlayer()} keyed>
                  {(player) => <PitchyTuner source={player.output} layout="row" width="90%" />}
                </Show>
              </div>
            </fieldset>

            <fieldset class="control-group color-group">
              <legend class="expandable-legend">Color</legend>
              <div class="expandable-content knob-grid">
                <ParamKnob param="distortion" label="Drive" player={samplePlayer()} />
                <div class="flex-col">
                  <ParamKnob param="feedback" label="Harmonics" player={samplePlayer()} />
                  <SamplerToggle param="feedbackMode" player={samplePlayer()} />
                </div>
                <ParamKnob param="feedbackPitch" label="Pitch" player={samplePlayer()} />
                <ParamKnob param="feedbackLpf" label="Tone" player={samplePlayer()} />
                {/* <ParamKnob param="feedbackDecay" label="Decay" player={samplePlayer()} /> */}
                <div
                  class="am-modulation-composite"
                  style="display: inline-flex; flex-direction: column; align-items: center; gap: 2px;"
                >
                  <ParamKnob param="amMod" label="AM" player={samplePlayer()} />
                  <span style="display: flex; flex-direction: row; align-items: space-between; gap: 4px;">
                    <ModulationWaveformSelect
                      // @ts-expect-error ships in the next @kidlib/web-audio
                      value={samplerParamValues().amWaveform}
                      // @ts-expect-error ships in the next @kidlib/web-audio
                      onChange={(waveform) => setSamplerParamValue('amWaveform', waveform)}
                    />
                    <input
                      aria-label="AM modulation octave offset"
                      style="text-align: center;"
                      type="number"
                      inputmode="numeric"
                      min={samplerParams.amModOctaveOffset.min}
                      max={samplerParams.amModOctaveOffset.max}
                      step={samplerParams.amModOctaveOffset.step}
                      value={samplerParamValues().amModOctaveOffset}
                      onInput={(e) => {
                        const raw = e.currentTarget.valueAsNumber;
                        if (Number.isFinite(raw)) {
                          setSamplerParamValue('amModOctaveOffset', clampAmOctaveOffset(raw));
                        }
                      }}
                      onChange={(e) => {
                        const raw = e.currentTarget.valueAsNumber;
                        const clamped = Number.isFinite(raw)
                          ? clampAmOctaveOffset(raw)
                          : samplerParamValues().amModOctaveOffset;
                        setSamplerParamValue('amModOctaveOffset', clamped);
                        e.currentTarget.value = String(clamped);
                      }}
                    />
                  </span>
                </div>
              </div>
            </fieldset>

            <fieldset class="control-group loop-group">
              <legend class="expandable-legend">Loop</legend>
              <div class="expandable-content knob-grid">
                <div class="flex-col">
                  <div class="flex-row">
                    <ParamKnob
                      param="loopStart"
                      showZoomToggle
                      label="Start"
                      player={samplePlayer()}
                      // minAllowed={() => samplerParamValues().trimStart}
                      // maxAllowed={() => samplerParamValues().loopEnd}
                      detentAt={() => samplerParamValues().loopEnd}
                    />
                    {/* <ParamKnob
                      param="loopEnd"
                      showZoomToggle
                      label="End"
                      player={samplePlayer()}
                      // minAllowed={() => samplerParamValues().loopStart}
                      // maxAllowed={() => samplerParamValues().trimEnd}
                      detentAt={() => samplerParamValues().loopStart}
                    /> */}
                    <ParamKnob
                      param="loopDuration"
                      label="Duration"
                      player={samplePlayer()}
                      detentAt={() => 0.0}
                    />
                  </div>
                  <ParamKnob
                    param="loopLengthGlide"
                    label="Glide"
                    layout="row"
                    size={30}
                    player={samplePlayer()}
                  />
                </div>
                <ParamKnob param="keytrackLoop" label="KeyTrack" player={samplePlayer()} />
                <div class="flex-col">
                  <ParamKnob param="loopDurationDrift" label="Drift" player={samplePlayer()} />
                  <SamplerToggle param="panDrift" class="flex-row-center" player={samplePlayer()} />
                </div>
                <ParamKnob param="speed" label="Speed" player={samplePlayer()} />
              </div>
            </fieldset>

            <fieldset class="control-group trim-group">
              <legend class="expandable-legend">Trim</legend>
              <div class="expandable-content flex-col">
                <div class="flex-row">
                  <ParamKnob param="trimStart" showZoomToggle player={samplePlayer()} />
                  <ParamKnob param="trimEnd" showZoomToggle player={samplePlayer()} />
                </div>
                <button class="crop-button" onClick={sampler.crop}>
                  Crop
                </button>
              </div>
            </fieldset>

            <div class="lfo-container">
              <fieldset class="control-group amp-lfo-group">
                <legend class="expandable-legend">Amp LFO</legend>
                <div class="expandable-content knob-grid">
                  <div class="flex-col">
                    <ParamKnob param="gainLFORate" label="Rate" player={samplePlayer()} />
                    <SamplerToggle param="gainLFOSync" player={samplePlayer()} />
                  </div>
                  <ParamKnob param="gainLFODepth" label="Depth" player={samplePlayer()} />
                </div>
              </fieldset>

              <fieldset class="control-group pitch-lfo-group">
                <legend class="expandable-legend">Pitch LFO</legend>
                <div class="expandable-content knob-grid">
                  <div class="flex-col">
                    <ParamKnob param="pitchLFORate" label="Rate" player={samplePlayer()} />
                    <SamplerToggle param="pitchLFOSync" player={samplePlayer()} />
                  </div>
                  <ParamKnob param="pitchLFODepth" label="Depth" player={samplePlayer()} />
                </div>
              </fieldset>
            </div>

            <fieldset class="control-group toggle-group">
              <legend class="expandable-legend">Toggles</legend>
              <div class="expandable-content">
                <SamplerToggle
                  param="timestretch"
                  player={samplePlayer()}
                  class="sampler-toggle-container"
                />
                <SamplerIconToggle param="playbackDirection" player={samplePlayer()} />
                <SamplerIconToggle param="loopLock" player={samplePlayer()} />
                <SamplerIconToggle param="holdLock" player={samplePlayer()} />
                <SamplerIconToggle param="pingPong" player={samplePlayer()} />
                <SamplerIconToggle param="startFromLoop" player={samplePlayer()} />
                <SamplerIconToggle param="loopUntilRelease" player={samplePlayer()} />
                <SamplerIconToggle param="pitch" player={samplePlayer()} />
                <SamplerStatus
                  audioInitialized={sampler.audioInitialized()}
                  sampleLoaded={sampler.sampleLoaded()}
                  error={sampler.samplerError()}
                />
              </div>
            </fieldset>

            <fieldset class="control-group keyboard-group">
              <legend class="expandable-legend">Keyboard</legend>
              <div class="expandable-content knob-grid">
                <PianoKeyboard
                  player={samplePlayer()}
                  keymap={keymap()}
                  octaveOffset={keyboardOctaveOffset()}
                  pressedNotes={computerKeyboard.pressedNotes()}
                  height={80}
                />
                <div class="keyboard-controls">
                  <div class="flex-row">
                    <RootNoteSelect value={rootNote()} onChange={setRootNote} />
                    <KeymapSelect value={keymapKey()} onChange={setKeymapKey} />
                  </div>

                  <div class="flex-row">
                    <ParamKnob param="glide" player={samplePlayer()} />
                    <SamplerIconToggle param="legato" player={samplePlayer()} />
                  </div>
                </div>
              </div>
            </fieldset>

            <RowCollapseIcons />
          </div>
        </div>

        {/* Unmounting stops any recording or playback, via SequenceControls' onCleanup. */}
        <Show when={sequenceShown()}>
          <SequenceControls />
        </Show>
      </div>
      <AudioPipePanel state={audioPipe.state} />
    </>
  );
};

export default App;
