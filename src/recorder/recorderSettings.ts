import { oneOf, persistedSignal } from '@/lib/persistedSignal';

const INPUT_SOURCES = ['audio-input', 'share', 'resample'] as const;
export type RecorderInputSource = (typeof INPUT_SOURCES)[number];

export const MIN_THRESHOLD_DB = -60;

export const [recorderInputSource, setRecorderInputSource] = persistedSignal<RecorderInputSource>(
  'recorder:input-source',
  'audio-input',
  oneOf(INPUT_SOURCES),
);

/** Empty means the system default input. */
export const [recorderInputDeviceId, setRecorderInputDeviceId] = persistedSignal(
  'recorder:input-device',
  '',
  (stored) => (typeof stored === 'string' ? stored : undefined),
);

/** The start threshold the user set or measured. Undefined means the Recorder's default. */
export const [recorderThreshold, setRecorderThreshold] = persistedSignal<number | undefined>(
  'recorder:threshold-db',
  undefined,
  (stored) =>
    typeof stored === 'number' && Number.isFinite(stored)
      ? Math.max(MIN_THRESHOLD_DB, Math.min(0, stored))
      : undefined,
);
