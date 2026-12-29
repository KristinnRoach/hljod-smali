import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const envelopeSvg = page.locator('svg').filter({ has: page.locator('[data-point]') });
  await page.goto('/');
  await page.waitForFunction(
    () => ((window as any).getSamplePlayer?.()?.audiobuffer?.length ?? 0) > 0,
    undefined,
    { timeout: 30_000 },
  );
  test.skip((await envelopeSvg.count()) === 0, 'EnvelopeEditor prototype is not selected');
});

test('double-clicking adds and removes envelope points', async ({ page }) => {
  const svg = page.locator('svg').filter({ has: page.locator('[data-point]') });
  const handles = svg.locator('[data-point]');
  const initialCount = await handles.count();
  // Empty space belongs to the plot container; the svg itself takes no input.
  const plot = svg.locator('..');
  const bounds = await svg.boundingBox();

  expect(bounds).not.toBeNull();
  await plot.dblclick({ position: { x: bounds!.width / 2, y: bounds!.height * 0.8 } });
  await expect(handles).toHaveCount(initialCount + 1);

  await handles.nth(1).dblclick();
  await expect(handles).toHaveCount(initialCount);
});

test('renders the loaded sample as a non-interactive underlay', async ({ page }) => {
  const waveform = page.locator('.env-group svg[aria-hidden="true"][pointer-events="none"] path');

  await expect(waveform).toHaveAttribute('d', /^M/);
});

test('right-clicking a point does not start a drag', async ({ page }) => {
  const handle = page
    .locator('svg')
    .filter({ has: page.locator('[data-point]') })
    .locator('[data-point]')
    .nth(1);
  const before = await handle.evaluate((element) => ({
    x: element.getAttribute('x'),
    y: element.getAttribute('y'),
  }));
  const bounds = await handle.boundingBox();

  expect(bounds).not.toBeNull();
  await page.mouse.move(bounds!.x + bounds!.width / 2, bounds!.y + bounds!.height / 2);
  await page.mouse.down({ button: 'right' });
  await page.mouse.move(bounds!.x + bounds!.width * 4, bounds!.y + bounds!.height * 4);
  await page.mouse.up({ button: 'right' });

  await expect
    .poll(() =>
      handle.evaluate((element) => ({
        x: element.getAttribute('x'),
        y: element.getAttribute('y'),
      })),
    )
    .toEqual(before);
});

test('dragging moves an interior point', async ({ page }) => {
  const handle = page
    .locator('svg')
    .filter({ has: page.locator('[data-point]') })
    .locator('[data-point]')
    .nth(1);
  const before = await page.evaluate(
    () => (window as any).getSamplePlayer().getEnvelope('amp').shape.points[1],
  );
  const bounds = await handle.boundingBox();

  expect(bounds).not.toBeNull();
  await page.mouse.move(bounds!.x + bounds!.width / 2, bounds!.y + bounds!.height / 2);
  await page.mouse.down();
  await page.mouse.move(bounds!.x + bounds!.width / 2 + 30, bounds!.y + bounds!.height / 2 + 30);
  await page.mouse.up();

  await expect
    .poll(() =>
      page.evaluate(
        () => (window as any).getSamplePlayer().getEnvelope('amp').shape.points[1].time,
      ),
    )
    .toBeGreaterThan(before.time);
  const after = await page.evaluate(
    () => (window as any).getSamplePlayer().getEnvelope('amp').shape.points[1],
  );
  expect(after.time).toBeGreaterThan(before.time);
  expect(after.value).toBeLessThan(before.value);
});

test('a click before switching envelopes does not add a point', async ({ page }) => {
  const svg = page.locator('svg').filter({ has: page.locator('[data-point]') });
  const plot = svg.locator('..');
  const bounds = await svg.boundingBox();

  expect(bounds).not.toBeNull();
  const position = { x: bounds!.width / 2, y: bounds!.height / 2 };
  await plot.click({ position });
  await page.getByLabel('Select Envelope').selectOption('pitch');

  const pitchHandles = svg.locator('[data-point]');
  const pitchCount = await page.evaluate(
    () => (window as any).getSamplePlayer().getEnvelope('pitch').shape.points.length,
  );
  await expect(pitchHandles).toHaveCount(pitchCount);
  const initialCount = await pitchHandles.count();
  await plot.click({ position });

  await expect(pitchHandles).toHaveCount(initialCount);
});

test('sample markers under the envelope stay draggable', async ({ page }) => {
  // A vertical line's box has zero width, which Playwright treats as hidden, so hit-test directly.
  const markerIsHit = await page.evaluate(() => {
    // The trim and loop markers can overlap; either one counts.
    const marker = document.querySelector<SVGLineElement>(
      '.env-group svg[pointer-events="none"] line',
    )!;
    const { x, y, height } = marker.getBoundingClientRect();
    return document.elementFromPoint(x, y + height / 2)?.closest('svg') === marker.ownerSVGElement;
  });
  expect(markerIsHit).toBe(true);
});

test('Alt-dragging a segment bends only that segment', async ({ page }) => {
  const svg = page.locator('svg').filter({ has: page.locator('[data-point]') });
  const points = () =>
    page.evaluate(() => (window as any).getSamplePlayer().getEnvelope('amp').shape.points);
  const before = await points();
  const bounds = (await svg.boundingBox())!;
  const x = bounds.x + (bounds.width * (before[1].time + before[2].time)) / 2 / before.at(-1).time;
  const y = bounds.y + bounds.height / 2;

  await page.keyboard.down('Alt');
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y - 10, { steps: 3 });
  await page.mouse.up();
  await page.keyboard.up('Alt');

  // Up on a falling segment holds it high for longer, which is a lower tension.
  await expect.poll(async () => (await points())[1].tension).toBeLessThan(4);
  const after = await points();
  expect(after[1]).toMatchObject({ time: before[1].time, value: before[1].value });
  expect(after.filter((_: unknown, index: number) => index !== 1)).toEqual(
    before.filter((_: unknown, index: number) => index !== 1),
  );
});
