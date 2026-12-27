import { expect, test } from '@playwright/test';

test('Solid sampler selects own their state and audio wiring', async ({ page }) => {
  await page.goto('/');

  const recordControls = page.getByRole('group', { name: 'Record' });
  const inputSource = recordControls.getByLabel('Audio input source');
  const inputDevice = recordControls.getByLabel('Audio input device');

  await expect(inputSource).toHaveValue('audio-input');
  await expect(inputDevice).toBeEnabled();

  await inputSource.selectOption('share');
  await expect(inputDevice).toBeDisabled();

  await inputSource.selectOption('audio-input');
  await expect(inputDevice).toBeEnabled();

  await page.waitForFunction(() => Boolean((window as any).getSamplePlayer?.()), undefined, {
    timeout: 30_000,
  });
  await page.evaluate(() => {
    const player = (window as any).getSamplePlayer();
    const setModulationWaveform = player.setModulationWaveform.bind(player);
    (window as any).__appliedAmWaveforms = [];
    player.setModulationWaveform = (modType: string, waveform: string) => {
      (window as any).__appliedAmWaveforms.push([modType, waveform]);
      setModulationWaveform(modType, waveform);
    };
  });

  const waveform = page.getByLabel('AM modulation waveform');
  const waveformIcon = waveform.locator('..').locator(':scope > [data-waveform]');
  await expect(waveformIcon).toBeVisible();
  await expect
    .poll(() => waveformIcon.evaluate((icon) => getComputedStyle(icon).maskImage))
    .not.toBe('none');

  const nextWaveform = (await waveform.inputValue()) === 'square' ? 'sine' : 'square';
  await waveform.selectOption(nextWaveform);
  await expect(waveform).toHaveValue(nextWaveform);
  await expect(waveformIcon).toHaveAttribute('data-waveform', nextWaveform);
  await expect
    .poll(() => page.evaluate(() => (window as any).__appliedAmWaveforms.at(-1)))
    .toEqual(['AM', nextWaveform]);
});

test('every waveform option renders a parseable icon mask', async ({ page }) => {
  await page.goto('/');
  const options = page.getByLabel('AM modulation waveform').locator('option');
  const icons = options.locator('[data-waveform]');
  expect(await options.count()).toBeGreaterThan(0);
  expect(await icons.count()).toBe(await options.count());

  // A malformed mask SVG fails XML parsing, resolves to nothing, and hides the icon.
  const broken = await icons.evaluateAll(async (elements) => {
    const checked = await Promise.all(
      elements.map(async (element) => {
        const name = element.getAttribute('data-waveform');
        const url = getComputedStyle(element).maskImage.match(/url\("?([^")]+)"?\)/)?.[1];
        if (!url) return name;
        const source = url.startsWith('data:')
          ? decodeURIComponent(url.slice(url.indexOf(',') + 1))
          : await (await fetch(url)).text();
        const parsed = new DOMParser().parseFromString(source, 'image/svg+xml');
        return parsed.querySelector('parsererror') ? name : null;
      }),
    );
    return checked.filter(Boolean);
  });

  expect(broken).toEqual([]);
});
