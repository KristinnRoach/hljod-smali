import { expect, test } from '@playwright/test';

async function startMic(page: import('@playwright/test').Page) {
  await page.goto('/');
  const start = page.getByRole('button', { name: 'Start mic' });
  await expect(start).toBeEnabled();
  await page.evaluate(() => {
    const player = (window as any).getSamplePlayer();
    const context: AudioContext = player.context;
    const gain = context.createGain();
    gain.gain.value = 0;
    const oscillator = context.createOscillator();
    const destination = context.createMediaStreamDestination();
    oscillator.connect(gain).connect(destination);
    oscillator.start();
    const stream = destination.stream;
    navigator.mediaDevices.getUserMedia = async () => stream;
    const notes: number[] = [];
    const play = player.play.bind(player);
    player.play = (note: number, velocity: number) => {
      notes.push(note);
      return play(note, velocity);
    };
    (window as any).micTest = { gain, notes, stream };
  });
  const notes = () => page.evaluate(() => (window as any).micTest.notes);
  const level = (value: number) =>
    page.evaluate((v) => {
      (window as any).micTest.gain.gain.value = v;
    }, value);
  await start.click();
  const stop = page.getByRole('button', { name: 'Stop mic' });
  await expect(stop).toBeVisible();
  return { level, notes, stop };
}

test('mic attacks play held keys, sustained sound stays quiet, stopping restores direct input', async ({
  page,
}) => {
  const { level, notes, stop } = await startMic(page);
  await page.keyboard.down('z');
  await page.keyboard.down('x');
  expect(await notes()).toEqual([]);
  await level(0.3);
  await expect.poll(notes).toHaveLength(2);
  const [low, high] = await notes();
  expect(low).toBeLessThan(high);
  await page.getByRole('button', { name: 'Pluck', exact: true }).click();
  await level(0);
  await expect(page.getByRole('meter', { name: 'Mic level' })).toHaveAttribute(
    'aria-valuenow',
    '-80',
  );
  await level(0.3);
  await expect.poll(notes).toEqual([low, high, low]);
  await stop.click();
  expect(await page.evaluate(() => (window as any).micTest.stream.getTracks()[0].readyState)).toBe(
    'ended',
  );
  await page.keyboard.up('z');
  await page.keyboard.up('x');
  await page.keyboard.press('x');
  expect(await notes()).toEqual([low, high, low, high]);
});

test('cancelling while permission is pending stops a late stream', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    navigator.mediaDevices.getUserMedia = () =>
      new Promise((resolve) => {
        (window as any).grantMic = () => {
          const stream = (window as any)
            .getSamplePlayer()
            .context.createMediaStreamDestination().stream;
          resolve(stream);
          (window as any).track = stream.getTracks()[0];
        };
      });
  });
  await page.getByRole('button', { name: 'Start mic' }).click();
  await page.waitForFunction(() => !!(window as any).grantMic);
  await page.getByRole('button', { name: 'Cancel mic' }).click();
  await page.evaluate(() => (window as any).grantMic());
  await expect.poll(() => page.evaluate(() => (window as any).track.readyState)).toBe('ended');
  await expect(page.getByRole('button', { name: 'Start mic' })).toBeEnabled();
});

test('Bow follows mic pressure without repeated attacks and restores gain on exit', async ({
  page,
}) => {
  const { level, notes, stop } = await startMic(page);
  const gain = () => page.evaluate(() => (window as any).getSamplePlayer().output.gain.value);
  const base = await gain();
  const input = () => page.evaluate(() => (window as any).getSamplePlayer().input.gain.value);
  const initialInput = await input();
  const bow = page.getByRole('button', { name: 'Bow', exact: true });
  await bow.click();
  await page.keyboard.down('z');
  await expect.poll(gain).toBeLessThan(0.01);
  expect(await notes()).toEqual([]);
  expect(await input()).toBeCloseTo(initialInput);
  await level(0.04);
  await expect.poll(notes).toHaveLength(1);
  await expect.poll(gain).toBeGreaterThan(base * 0.2);
  expect(await gain()).toBeLessThan(base * 0.7);
  await level(0.6);
  await expect.poll(gain).toBeGreaterThan(base * 0.9);
  await level(0);
  await expect.poll(gain).toBeLessThan(0.005);
  expect(await notes()).toHaveLength(1);
  await level(0.5);
  await expect.poll(notes).toHaveLength(2);
  await page.getByRole('button', { name: 'Strum', exact: true }).click();
  await expect.poll(gain).toBeCloseTo(base);
  await level(0);
  await bow.click();
  await expect.poll(gain).toBeLessThan(0.01);
  await stop.click();
  await expect.poll(gain).toBeCloseTo(base);
});
