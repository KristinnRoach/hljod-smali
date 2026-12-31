// WebMCP tools: let an agent drive the app through the same paths as the UI.
// Chrome needs chrome://flags/#enable-webmcp-testing.
//
// To add a tool, add one `registerTool` call below. Keep the schema inline so
// `execute`'s input is typed from it. Return a short string saying what happened.
import { playNote } from '@/io/noteInput';
import { listFeatureFlags, setFeatureFlag } from '@/lib/featureFlag';
import { getSamplePlayer } from '@/sampler/samplePlayer';
import {
  appParams,
  parseParamValue,
  samplerParamValues,
  setSamplerParamValue,
  type AppParamKey,
  type AppParamValues,
} from '@/sampler/samplerParamState';
import { EXAMPLE_MIDI_URL, playMidiFile } from '@/sequence/sequenceTransport';

const settableParams = Object.entries(appParams);

/** The values a param accepts, for the tool description and errors. */
const allowed = (descriptor: (typeof settableParams)[number][1]) => {
  if (descriptor.kind === 'boolean') return 'true, false';
  if (descriptor.kind === 'choice') return descriptor.options.join(', ');
  return descriptor.allowedValues?.join(', ') ?? `${descriptor.min}..${descriptor.max}`;
};

/** Registers every tool. Returns a function that unregisters them. */
export function registerWebmcpTools(inspectSampler: () => object): () => void {
  const controller = new AbortController();
  const modelContext = document.modelContext;
  if (!modelContext) return () => {};
  const options = { signal: controller.signal };
  // Aborting on cleanup rejects a pending registration; only report real failures.
  const onError = (error: unknown) => {
    if (!controller.signal.aborted) console.error('WebMCP registerTool failed', error);
  };

  modelContext
    .registerTool(
      {
        name: 'inspect_sampler',
        description: 'Read the current sampler readiness, sample, instrument, and parameter state.',
        inputSchema: { type: 'object', properties: {} },
        annotations: { readOnlyHint: true },
        execute: () => JSON.stringify(inspectSampler()),
      },
      options,
    )
    .catch(onError);

  modelContext
    .registerTool(
      {
        name: 'play_note',
        description:
          'Play a MIDI note on the current sampler. Starts the note only; it is not released.',
        inputSchema: {
          type: 'object',
          properties: {
            midiNote: { type: 'number', description: 'MIDI note number to play.' },
            velocity: { type: 'number', description: 'Optional MIDI velocity.' },
            glideTime: { type: 'number', description: 'Optional glide time in seconds.' },
          },
          required: ['midiNote'],
        },
        execute: ({ midiNote, velocity, glideTime }) => {
          const player = getSamplePlayer();
          if (!player) throw new Error('Sampler is not ready.');
          playNote(
            { play: (n, v) => player.play(n, v, glideTime), release: (n) => player.release(n) },
            midiNote,
            velocity,
          );
          return `Playing ${midiNote}.`;
        },
      },
      options,
    )
    .catch(onError);

  modelContext
    .registerTool(
      {
        name: 'set_sampler_param',
        description:
          'Set a sampler parameter, same as using its control. Returns the value in effect.',
        inputSchema: {
          type: 'object',
          properties: {
            param: {
              type: 'string',
              enum: settableParams.map(([key]) => key),
              description: settableParams
                .map(([key, descriptor]) => `${key} (${allowed(descriptor)})`)
                .join(', '),
            },
            value: { description: 'A number, true/false, or one of the listed names.' },
          },
          required: ['param', 'value'],
        },
        execute: ({ param, value }) => {
          if (!settableParams.some(([key]) => key === param)) {
            throw new Error(`Unknown param "${param}".`);
          }
          const key = param as AppParamKey;
          const descriptor = appParams[key];
          const parsed = parseParamValue(key, value);
          const valid =
            typeof parsed === 'number' && descriptor.kind === 'number'
              ? parsed >= descriptor.min &&
                parsed <= descriptor.max &&
                (descriptor.allowedValues?.includes(parsed) ?? true)
              : parsed !== undefined;
          if (!valid) throw new Error(`${key} accepts ${allowed(descriptor)}.`);
          setSamplerParamValue(key, parsed as AppParamValues[AppParamKey]);
          return `${key} = ${samplerParamValues()[key]}`;
        },
      },
      options,
    )
    .catch(onError);

  modelContext
    .registerTool(
      {
        name: 'list_feature_flags',
        description: 'List feature flag names, labels, and current on/off values.',
        inputSchema: { type: 'object', properties: {} },
        annotations: { readOnlyHint: true },
        execute: () => JSON.stringify(listFeatureFlags()),
      },
      options,
    )
    .catch(onError);

  modelContext
    .registerTool(
      {
        name: 'set_feature_flag',
        description: `Turn an unreleased feature on or off. Persists in this browser. Flags: ${listFeatureFlags()
          .map(({ name, label }) => `${name} (${label})`)
          .join(', ')}.`,
        inputSchema: {
          type: 'object',
          properties: {
            name: { type: 'string', enum: listFeatureFlags().map(({ name }) => name) },
            on: { type: 'boolean' },
          },
          required: ['name', 'on'],
        },
        execute: ({ name, on }) => setFeatureFlag(name, on),
      },
      options,
    )
    .catch(onError);

  modelContext
    .registerTool(
      {
        name: 'play_midi_file',
        description: `Load a MIDI file and loop it on the sampler, timed by the file's tempo. Omit url to play the bundled example; pass null to stop. Bundled example: ${EXAMPLE_MIDI_URL}`,
        inputSchema: {
          type: 'object',
          properties: {
            url: {
              type: ['string', 'null'],
              description: 'URL of a .mid file, relative to the app; null stops playback.',
            },
          },
        },
        execute: ({ url }) => {
          if (url !== undefined && url !== null && typeof url !== 'string') {
            throw new Error('url must be a string or null.');
          }
          return playMidiFile(url);
        },
      },
      options,
    )
    .catch(onError);

  return () => controller.abort();
}
