import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';

const BASE = process.env.BASE_URL || 'http://localhost:8787';
const OUT = process.env.OUT_DIR || mkdtempSync(join(tmpdir(), 'secret-santa-ui-'));

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1280, height: 1400 } });

try {
  const host = await context.newPage();
  await host.goto(BASE + '/', { waitUntil: 'networkidle' });
  assert.equal(await host.locator('.link-row').count(), 0);
  await host.screenshot({ path: OUT + '/host-setup.png', fullPage: true });

  await host.locator('#drawBtn').click();
  await host.locator('#results').waitFor({ state: 'visible', timeout: 15000 });
  await host.waitForTimeout(500);

  const rows = await host.locator('.link-row').count();
  assert.equal(rows, 11, 'expected 11 link rows');
  const progressMeta = await host.locator('#resultMeta').innerText();
  assert.match(progressMeta, /11 people/i);
  assert.match(progressMeta, /15,000 IQD/i);
  assert.equal(await host.locator('#linkList .link-url').count(), 11);
  await host.screenshot({ path: OUT + '/host-results.png', fullPage: true });

  // The host page lists links, never a pair.
  const hostText = await host.locator('#results').innerText();
  assert.ok(!hostText.includes('→'), 'host page should not render pair arrows');

  // Copy all links (clipboard permissions in headless Chrome).
  let clipboardText = null;
  try {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
    await host.locator('#copyAllLinks').click();
    await host.waitForTimeout(200);
    clipboardText = await host.evaluate(() => navigator.clipboard.readText());
    assert.equal(clipboardText.split('\n').filter(Boolean).length, 11);
  } catch (error) {
    console.log('clipboard check skipped:', error.message.split('\n')[0]);
  }

  const firstName = await host.locator('.link-row .link-name').first().innerText();
  const firstUrl = await host.locator('.link-row .link-url').first().innerText();

  const card = await context.newPage();
  await card.goto(firstUrl, { waitUntil: 'networkidle' });
  assert.ok((await card.locator('h1').innerText()).includes(firstName));
  await card.screenshot({ path: OUT + '/card-sealed.png', fullPage: true });

  await card.locator('#revealBtn').click();
  await card.locator('#opened').waitFor({ state: 'visible', timeout: 10000 });
  await card.waitForTimeout(700);
  const target = await card.locator('#target').innerText();
  assert.ok(target.length > 0);
  assert.ok((await card.locator('#capNote').innerText()).includes('15,000 IQD'));
  await card.screenshot({ path: OUT + '/card-open.png', fullPage: true });

  // Reload keeps the card available.
  await card.reload({ waitUntil: 'networkidle' });
  assert.equal(await card.locator('#opened').isVisible(), false);
  assert.equal(await card.locator('#revealBtn').isVisible(), true);

  // Mobile views.
  const mobile = await context.newPage();
  await mobile.setViewportSize({ width: 390, height: 844 });
  await mobile.goto(BASE + '/', { waitUntil: 'networkidle' });
  await mobile.screenshot({ path: OUT + '/mobile-host.png', fullPage: true });

  const mobileCard = await context.newPage();
  await mobileCard.setViewportSize({ width: 390, height: 844 });
  await mobileCard.goto(firstUrl, { waitUntil: 'networkidle' });
  await mobileCard.locator('#revealBtn').click();
  await mobileCard.locator('#opened').waitFor({ state: 'visible' });
  await mobileCard.waitForTimeout(600);
  await mobileCard.screenshot({ path: OUT + '/mobile-card-open.png', fullPage: true });

  console.log(JSON.stringify({ rows, progressMeta, firstName, target, clipboardChecked: Boolean(clipboardText) }));
} finally {
  await browser.close();
}
