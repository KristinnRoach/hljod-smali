import { expect, test } from '@playwright/test';

test('app, recorder and UI preferences survive a reload', async ({ page }) => {
  await page.goto('/');
  const record = page.getByRole('button', { name: 'Record Sample' });
  const source = page.getByLabel('Audio input source');
  const threshold = page.getByRole('slider', { name: 'Recording start threshold' });
  const rootNote = page.getByLabel('Scale root note');
  const keymap = page.getByLabel('Keyboard keymap');
  const envelope = page.getByLabel('Select Envelope');
  const durationLock = page.getByRole('checkbox', { name: 'Lock loop duration' });
  const trimZoom = page.getByRole('checkbox', { name: 'trimStart follow zoom' });
  await expect(record).toBeEnabled();

  await source.selectOption('resample');
  await threshold.fill('-42');
  await rootNote.selectOption('D');
  await keymap.selectOption('minor');
  await envelope.selectOption('pitch');
  // The input itself ignores the pointer; its label takes the click.
  await durationLock.locator('..').click();
  await trimZoom.locator('..').click();
  await page.keyboard.press('Shift+Backquote');

  await page.reload();
  await expect(record).toBeEnabled();

  await expect(source).toHaveValue('resample');
  await expect(threshold).toHaveValue('-42');
  await expect(rootNote).toHaveValue('D');
  await expect(keymap).toHaveValue('minor');
  await expect(envelope).toHaveValue('pitch');
  await expect(durationLock).toBeChecked();
  await expect(trimZoom).toBeChecked();
  expect(await page.evaluate(() => localStorage.getItem('keyboard:octave-offset'))).toBe('1');
});
