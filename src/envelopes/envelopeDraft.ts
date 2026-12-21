import type {
  EnvelopeConfig,
  EnvelopePoint,
  SampleEnvelopeId,
  SamplePlayer,
} from '@kidlib/web-audio';

const ENVELOPE_DRAFT_STORAGE_KEY = 'play:working-envelope-draft:v2';

export type EnvelopeStates = Partial<Record<SampleEnvelopeId, EnvelopeConfig>>;

export const loadEnvelopeDraft = (): EnvelopeStates => {
  try {
    return JSON.parse(sessionStorage.getItem(ENVELOPE_DRAFT_STORAGE_KEY) ?? '{}');
  } catch {
    return {};
  }
};

export const persistEnvelopeDraft = (player: SamplePlayer) => {
  try {
    sessionStorage.setItem(
      ENVELOPE_DRAFT_STORAGE_KEY,
      JSON.stringify(
        Object.fromEntries(player.envelopeIds.map((id) => [id, player.getEnvelope(id)])),
      ),
    );
  } catch {
    // Live state remains usable when session storage is unavailable.
  }
};

/** A point saved before web-audio replaced `curve` with `tension`. */
type OldEnvelopePoint = EnvelopePoint & { curve?: string };

/** Converts points that still have a `curve`, so they sound as they did when saved. */
const convertCurves = (id: string, config: EnvelopeConfig): EnvelopeConfig => ({
  ...config,
  shape: {
    ...config.shape,
    points: config.shape.points.map((point: OldEnvelopePoint) => {
      if (point.curve === undefined) return point;
      const { curve, tension, ...rest } = point;
      if (curve !== 'exponential') return rest;
      // Without a tension, amp bent by 4 and every other envelope played straight.
      const kept = tension ?? (id === 'amp' ? 4 : undefined);
      return kept === undefined ? rest : { ...rest, tension: kept };
    }),
  },
});

// ponytail: envelopes that fail validation drop to defaults. Saved instruments and the
// session draft both load through here, so old points are converted here and the stored
// data is left alone. See #33.
export const applyEnvelopes = (player: SamplePlayer, envelopes: EnvelopeStates) => {
  player.resetEnvelope();
  Object.entries(envelopes).forEach(([id, config]) => {
    try {
      player.updateEnvelope(id as SampleEnvelopeId, convertCurves(id, config));
    } catch (error) {
      console.warn(`Dropped invalid ${id} envelope`, error);
    }
  });
};
