import { createSignal, type Setter, type Signal } from 'solid-js';

/**
 * A signal saved in localStorage as JSON. `parse` turns a stored value into a
 * valid one, or returns undefined to use `fallback`.
 */
export function persistedSignal<T>(
  key: string,
  fallback: T,
  parse: (stored: unknown) => T | undefined,
): Signal<T> {
  const read = (): T => {
    try {
      const stored = localStorage.getItem(key);
      return stored === null ? fallback : (parse(JSON.parse(stored)) ?? fallback);
    } catch {
      return fallback;
    }
  };

  const [value, setValue] = createSignal<T>(read());
  const setAndStore = ((next: Exclude<T, Function> | ((current: T) => T)) => {
    const updated = setValue(next);
    try {
      localStorage.setItem(key, JSON.stringify(updated));
    } catch {
      // Persistence is optional; the signal still changes for this session.
    }
    return updated;
  }) as Setter<T>;

  return [value, setAndStore];
}

/** Parser for `persistedSignal` that only accepts one of `options`. */
export const oneOf =
  <T>(options: readonly T[]) =>
  (stored: unknown): T | undefined =>
    options.find((option) => option === stored);
