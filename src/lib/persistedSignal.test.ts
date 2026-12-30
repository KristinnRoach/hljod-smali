import { afterEach, beforeEach, expect, test, vi } from 'vite-plus/test';
import { oneOf, persistedSignal } from './persistedSignal';

const store = new Map<string, string>();
const parseNumber = (stored: unknown) => (typeof stored === 'number' ? stored : undefined);

beforeEach(() => {
  store.clear();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  });
});
afterEach(() => vi.unstubAllGlobals());

test('starts at the fallback, then stores and restores what is set', () => {
  const [value, setValue] = persistedSignal('key', 1, parseNumber);
  expect(value()).toBe(1);
  expect(store.has('key')).toBe(false);

  setValue(2);
  setValue((current) => current + 1);
  expect(value()).toBe(3);
  expect(persistedSignal('key', 1, parseNumber)[0]()).toBe(3);
});

test('restores falsy values instead of the fallback', () => {
  store.set('key', 'false');
  expect(persistedSignal('key', true, oneOf([true, false]))[0]()).toBe(false);
});

test.each(['{not json', '"text"', 'null'])('falls back when %s is stored', (stored) => {
  store.set('key', stored);
  expect(persistedSignal('key', 1, parseNumber)[0]()).toBe(1);
});

test('oneOf rejects values outside the options', () => {
  store.set('key', '"c"');
  expect(persistedSignal('key', 'a', oneOf(['a', 'b']))[0]()).toBe('a');
});

test('still works for the session when storage throws', () => {
  const blocked = () => {
    throw new Error('blocked');
  };
  vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked });

  const [value, setValue] = persistedSignal('key', 1, parseNumber);
  expect(value()).toBe(1);
  setValue(2);
  expect(value()).toBe(2);
});
