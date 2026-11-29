/// <reference types="node" />

import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test('the toolbar downloads the current sample after cropping', async ({ page }) => {
  await page.goto('/');
  await page.getByTitle('Toggle Toolbar').click();
  const button = page.getByRole('button', { name: 'Download sample' });
  await expect(button).toBeEnabled({ timeout: 30_000 });

  const readSample = () =>
    page.evaluate(() => {
      const sample = (window as any).getSamplePlayer().audiobuffer as AudioBuffer;
      return { length: sample.length, channels: sample.numberOfChannels, rate: sample.sampleRate };
    });
  const before = await readSample();
  await page
    .locator('[data-param="trimStart"] [data-knob]')
    .evaluate((element) => (element as any).setValue(0.2));
  await page.getByRole('button', { name: 'Crop', exact: true }).click();
  await expect.poll(async () => (await readSample()).length).toBeLessThan(before.length);
  const sample = await readSample();

  const downloadPromise = page.waitForEvent('download');
  await button.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('sample.wav');

  const wav = await readFile(await download.path());
  expect(wav.toString('ascii', 0, 4)).toBe('RIFF');
  expect(wav.toString('ascii', 8, 12)).toBe('WAVE');
  expect(wav.readUInt16LE(22)).toBe(sample.channels);
  expect(wav.readUInt32LE(24)).toBe(sample.rate);
  expect(wav.length).toBe(44 + sample.length * sample.channels * 2);
});
