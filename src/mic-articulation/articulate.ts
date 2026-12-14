import type { NoteTarget } from '@kidlib/web-audio/io';
import { captureNoteInput, releaseNote, releaseSound, soundNote } from '@/io/noteInput';

export type Mode = 'Strum' | 'Pluck' | 'Bow';

export function articulate(player: NoteTarget, onChange: (notes: number[]) => void) {
  const held = new Set<number>();
  let notes: number[] = [];
  let descending = false;
  let lastPluck = -1;
  const pending = new Map<number, ReturnType<typeof setTimeout>>();

  const bowed = new Set<number>();
  let quietSince: number | undefined;

  function endBow() {
    for (const note of bowed) releaseSound(player, note);
    bowed.clear();
    quietSince = undefined;
  }

  // Keep the same voices through brief gaps in the friction. A full pause
  // re-arms even a short, non-looping sample for the next stroke.
  function bow(pressure: number, now: number, fadeMs: number) {
    if (pressure <= 0) {
      quietSince ??= now;
      if (now - quietSince >= fadeMs / 1000) endBow();
      return;
    }
    quietSince = undefined;
    for (const note of held) {
      if (bowed.has(note)) continue;
      soundNote(player, note, 110);
      bowed.add(note);
    }
  }

  function cancelStroke() {
    for (const timer of pending.values()) clearTimeout(timer);
    pending.clear();
  }

  function reset() {
    endBow();
    cancelStroke();
    descending = false;
    lastPluck = -1;
  }

  function update() {
    notes = [...held].sort((a, b) => a - b);
    if (!notes.length) reset();
    onChange(notes);
  }

  const restore = captureNoteInput(player, {
    play(note) {
      held.add(note);
      update();
    },
    release(note) {
      clearTimeout(pending.get(note));
      pending.delete(note);
      bowed.delete(note);
      held.delete(note);
      update();
    },
  });

  function trigger(mode: Exclude<Mode, 'Bow'>, strength: number, spread: number) {
    if (!notes.length) return;
    const velocity = Math.round(30 + strength * 97);
    if (mode === 'Pluck') {
      lastPluck = notes.find((note) => note > lastPluck) ?? notes[0];
      soundNote(player, lastPluck, velocity);
      return;
    }

    // A new stroke interrupts the last. Keep later notes cancellable on key-up.
    cancelStroke();
    const order = descending ? [...notes].reverse() : notes;
    descending = !descending;
    order.forEach((note, index) => {
      if (!index || !spread) {
        soundNote(player, note, velocity);
        return;
      }
      pending.set(
        note,
        setTimeout(
          () => {
            pending.delete(note);
            soundNote(player, note, velocity);
          },
          (spread * index) / (order.length - 1),
        ),
      );
    });
  }

  function stop() {
    restore();
    bowed.clear();
    for (const note of held) releaseNote(player, note);
    held.clear();
    update();
  }

  return { trigger, bow, reset, stop };
}
