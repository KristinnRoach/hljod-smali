import { test, expect, type Page } from '@playwright/test';

const waitForLoadedSample = (page: Page) =>
  page.waitForFunction(
    () => ((window as any).getSamplePlayer?.()?.audiobuffer?.length ?? 0) > 0,
    undefined,
    {
      timeout: 30_000,
    },
  );

const readWorkingSampleBytes = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<number>((resolve, reject) => {
        const req = indexedDB.open('SampleDatabase');
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const opened = req.result;
          const tx = opened.transaction('workingSample', 'readonly');
          const get = tx.objectStore('workingSample').get('current');
          // Close before resolving: a lingering second connection blocks the
          // app's Dexie on the next schema bump.
          get.onsuccess = () => {
            opened.close();
            resolve(get.result?.sample?.byteLength ?? 0);
          };
          get.onerror = () => {
            opened.close();
            reject(get.error);
          };
        };
      }),
  );

// Covers the wiring that instrumentLibrary's unit tests can't reach: App,
// SaveButton and InstrumentListSection all going through the one module, plus
// the working-samples restore on reload.
test.describe('instrument persistence', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Start from an empty library so `Instrument 1` is predictable.
    await page.evaluate(() => indexedDB.deleteDatabase('SampleDatabase'));
    await page.reload();
    await waitForLoadedSample(page);
  });

  const openLibrary = async (page: Page) => {
    await page.getByTitle('Toggle Toolbar').click();
    await page.getByTitle('View saved instruments').click();
    await expect(page.locator('.sidebar')).toHaveClass(/sidebar-open/);
  };

  test('saving adds the instrument to the library without a manual refresh', async ({ page }) => {
    await page.getByTitle('Toggle Toolbar').click();
    await page.getByTitle('Save instrument').click();

    const nameInput = page.getByPlaceholder('Instrument Name');
    await expect(nameInput).toHaveValue('Instrument 1');
    await nameInput.press('Enter');

    await expect(page.getByText('Saved “Instrument 1”')).toBeVisible();

    // The list refreshes via instrumentLibrary.subscribe(), not a document event.
    await page.getByTitle('View saved instruments').click();
    await expect(page.locator('.instrument-name', { hasText: 'Instrument 1' })).toBeVisible();
  });

  test('saved envelope settings are restored with the instrument', async ({ page }) => {
    const shape = page
      .locator('svg')
      .filter({ has: page.locator('[data-point]') })
      .locator('polyline');
    const setAmpEnvelope = (timeScale: number, peakTime: number) =>
      page.evaluate(
        ([timeScale, peakTime]) => {
          const player = (window as any).getSamplePlayer();
          const { shape } = player.getEnvelope('amp');
          const end = shape.points.at(-1).time;
          player.updateEnvelope('amp', {
            timeScale,
            shape: {
              ...shape,
              points: [
                { time: 0, value: 0 },
                { time: end * peakTime, value: 1 },
                { time: end, value: 0 },
              ],
              sustainPoint: 1,
              releasePoint: 1,
            },
          });
        },
        [timeScale, peakTime],
      );
    const readAmpEnvelope = () =>
      page.evaluate(() => (window as any).getSamplePlayer().getEnvelope('amp'));

    await setAmpEnvelope(1.75, 0.2);
    const saved = await readAmpEnvelope();
    const savedShape = await shape.getAttribute('points');

    await page.getByTitle('Toggle Toolbar').click();
    await page.getByTitle('Save instrument').click();
    await page.getByPlaceholder('Instrument Name').press('Enter');
    await expect(page.getByText('Saved “Instrument 1”')).toBeVisible();

    await setAmpEnvelope(2.5, 0.8);
    await expect.poll(() => shape.getAttribute('points')).not.toBe(savedShape);

    await page.getByTitle('View saved instruments').click();
    await page.locator('.instrument-name', { hasText: 'Instrument 1' }).click();

    await expect.poll(readAmpEnvelope).toEqual(saved);
    await expect.poll(() => shape.getAttribute('points')).toBe(savedShape);
  });

  test('loop until release and pitch toggles are restored with the instrument', async ({
    page,
  }) => {
    const loopUntilRelease = page.getByRole('button', { name: 'Loop until release' });
    const pitch = page.getByRole('button', { name: 'Toggle Pitch' });
    const readPlayer = () =>
      page.evaluate(() => {
        const player = (window as any).getSamplePlayer();
        return [player.loopUntilRelease, player.getPitchKeytrack()];
      });

    await loopUntilRelease.click();
    await pitch.click();
    await expect.poll(readPlayer).toEqual([true, 0]);

    await page.getByTitle('Toggle Toolbar').click();
    await page.getByTitle('Save instrument').click();
    await page.getByPlaceholder('Instrument Name').press('Enter');
    await expect(page.getByText('Saved “Instrument 1”')).toBeVisible();

    await loopUntilRelease.click();
    await pitch.click();
    await expect.poll(readPlayer).toEqual([false, 1]);

    await page.getByTitle('View saved instruments').click();
    await page.locator('.instrument-name', { hasText: 'Instrument 1' }).click();

    await expect.poll(readPlayer).toEqual([true, 0]);
    await expect(loopUntilRelease).toHaveAttribute('aria-pressed', 'true');
    await expect(pitch).toHaveAttribute('aria-pressed', 'false');
  });

  test('toggles and the AM waveform are restored with the instrument and after a reload', async ({
    page,
  }) => {
    const iconToggles = [
      'Toggle Playback Direction',
      'Ping-pong loop',
      'Start from loop',
      'Toggle Legato',
    ].map((name) => page.getByRole('button', { name }));
    const switches = [
      'Timestretch',
      'Feedback mode',
      'Pan drift',
      'Amp LFO sync',
      'Pitch LFO sync',
    ].map((name) => page.locator('label').and(page.getByTitle(name, { exact: true })));
    const waveform = page.getByLabel('AM modulation waveform');
    const toggleAll = async () => {
      for (const toggle of iconToggles) await toggle.click();
      for (const toggle of switches) await toggle.click();
    };
    const readPlayer = () =>
      page.evaluate(() => {
        const params = (window as any).getSamplePlayer().getParams();
        return {
          playbackDirection: params.playbackDirection,
          loopPingPong: params.loopPingPong,
          startFromLoop: params.startFromLoop,
          legato: [
            params.legatoMode,
            params.legatoGlide,
            params.legatoIntervalMin,
            params.legatoIntervalMax,
          ],
          timestretchMode: params.timestretchMode,
          feedbackMode: params.feedbackMode,
          panDrift: params.panDrift,
          gainLFOSync: params.gainLFOSync,
          pitchLFOSync: params.pitchLFOSync,
          amWaveform: params.amWaveform,
        };
      });
    const changed = {
      playbackDirection: 'reverse',
      loopPingPong: true,
      startFromLoop: true,
      legato: ['always', 'legato', -6, 6],
      timestretchMode: 'period',
      feedbackMode: 'monophonic',
      panDrift: false,
      gainLFOSync: true,
      pitchLFOSync: true,
      amWaveform: 'sine',
    };

    await toggleAll();
    await waveform.selectOption('sine');
    await expect.poll(readPlayer).toEqual(changed);

    await page.getByTitle('Toggle Toolbar').click();
    await page.getByTitle('Save instrument').click();
    await page.getByPlaceholder('Instrument Name').press('Enter');
    await expect(page.getByText('Saved “Instrument 1”')).toBeVisible();

    await toggleAll();
    await waveform.selectOption('pulse');
    await expect.poll(readPlayer).not.toEqual(changed);

    await page.getByTitle('View saved instruments').click();
    await page.locator('.instrument-name', { hasText: 'Instrument 1' }).click();
    await expect.poll(readPlayer).toEqual(changed);

    await page.reload();
    await waitForLoadedSample(page);
    await expect.poll(readPlayer).toEqual(changed);
    await expect(iconToggles[3]).toHaveAttribute('aria-pressed', 'true');
    await expect(waveform).toHaveValue('sine');
  });

  test('an instrument saved before web-audio 0.15 loads with converted values', async ({
    page,
  }) => {
    await page.getByTitle('Toggle Toolbar').click();
    await page.getByTitle('Save instrument').click();
    await page.getByPlaceholder('Instrument Name').press('Enter');
    await expect(page.getByText('Saved “Instrument 1”')).toBeVisible();

    await page.evaluate(
      () =>
        new Promise<void>((resolve, reject) => {
          const open = indexedDB.open('SampleDatabase');
          open.onerror = () => reject(open.error);
          open.onsuccess = () => {
            const opened = open.result;
            const tx = opened.transaction('instruments', 'readwrite');
            const store = tx.objectStore('instruments');
            const getAll = store.getAll();
            getAll.onsuccess = () =>
              store.put({
                ...getAll.result[0],
                params: {
                  gainLFORate: 0.03,
                  highpassFilter: 200,
                  lowpassFilter: 3000,
                  pitchLFODepth: 0.5,
                  loopUntilRelease: 1,
                  grainLoop: 0,
                },
              });
            tx.oncomplete = () => {
              opened.close();
              resolve();
            };
            tx.onerror = () => reject(tx.error);
          };
        }),
    );

    await page.getByTitle('View saved instruments').click();
    await page.locator('.instrument-name', { hasText: 'Instrument 1' }).click();
    await expect
      .poll(() =>
        page.evaluate(() => {
          const p = (window as any).getSamplePlayer().getParams();
          return [
            Number(p.gainLFORate.toFixed(3)),
            p.pitchLFODepth,
            p.voiceHighpassFilter,
            p.voiceLowpassFilter,
            p.loopUntilRelease,
            p.grainLoop,
            p.feedbackMode,
          ];
        }),
      )
      .toEqual([3.1, 100, 200, 3000, true, false, 'polyphonic']);
  });

  test('working envelope settings survive a reload', async ({ page }) => {
    await page.evaluate(() => {
      const player = (window as any).getSamplePlayer();
      player.updateEnvelope('amp', { timeScale: 1.5 });
    });

    await page.reload();
    await waitForLoadedSample(page);

    await expect
      .poll(() =>
        page.evaluate(() => (window as any).getSamplePlayer().getEnvelope('amp').timeScale),
      )
      .toBe(1.5);
  });

  test('the built-in instrument is always listed first', async ({ page }) => {
    await openLibrary(page);
    await expect(page.locator('.instrument-name').first()).toHaveText('Default');
  });

  test('selecting the built-in instrument does not prefill its name on save', async ({ page }) => {
    await openLibrary(page);
    await page.locator('.instrument-name', { hasText: 'Default' }).click();
    await expect(page.locator('.sidebar')).not.toHaveClass(/sidebar-open/);

    await page.getByTitle('Save instrument').click();
    // "Default" would collide with the built-in instrument's own list entry.
    await expect(page.getByPlaceholder('Instrument Name')).toHaveValue('Instrument 1');
  });

  test('a deleted instrument leaves the library', async ({ page }) => {
    await page.getByTitle('Toggle Toolbar').click();
    await page.getByTitle('Save instrument').click();
    await page.getByPlaceholder('Instrument Name').press('Enter');
    await expect(page.getByText('Saved “Instrument 1”')).toBeVisible();

    await page.getByTitle('View saved instruments').click();
    await page.getByTitle('Delete Instrument 1').click();
    await expect(page.locator('.instrument-name', { hasText: 'Instrument 1' })).toHaveCount(0);
  });

  test('the working sample survives a reload', async ({ page }) => {
    await expect.poll(() => readWorkingSampleBytes(page)).toBeGreaterThan(0);

    let builtinRequested = false;
    page.on('request', (request) => {
      if (request.url().includes('/audio/init_sample.webm')) builtinRequested = true;
    });

    await page.reload();
    await waitForLoadedSample(page);
    expect(builtinRequested).toBe(false);

    // Restored from IndexedDB rather than refetched from public/audio/.
    expect(await readWorkingSampleBytes(page)).toBeGreaterThan(0);
  });
});
