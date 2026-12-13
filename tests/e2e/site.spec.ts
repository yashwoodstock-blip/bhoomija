import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import path from 'node:path';

const ROUTES = [
  '/',
  '/my-view/',
  '/the-journey/',
  '/sita/',
  '/rama-and-sita/',
  '/sources/',
  '/key-questions/',
  '/key-questions/chhaya-sita/',
  '/where-i-differ/',
  '/what-i-leave-out/',
  '/how-this-is-told/',
  '/characters/',
  '/short-stories/',
  '/glossary/',
  '/map/',
  '/author-note/',
  '/search/',
];

const VIEWPORTS = [
  { name: 'phone-320', width: 320, height: 640 },
  { name: 'phone-360', width: 360, height: 780 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'laptop-1366', width: 1366, height: 768 },
  { name: 'desktop-1920', width: 1920, height: 1080 },
];

test.describe('Responsive overflow and accessibility checks', () => {
  for (const vp of VIEWPORTS) {
    test(`no horizontal overflow across routes at ${vp.width}px`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of ROUTES) {
        await page.goto(route);
        await page.waitForLoadState('domcontentloaded');
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > window.innerWidth + 1;
        });
        expect(overflow, `Horizontal overflow on ${route} at ${vp.width}px`).toBe(false);
      }
    });
  }

  const axeSampleRoutes = [
    '/',
    '/my-view/',
    '/the-journey/',
    '/sita/',
    '/rama-and-sita/',
    '/where-i-differ/',
    '/key-questions/chhaya-sita/',
    '/characters/',
    '/map/',
    '/search/',
  ];
  for (const route of axeSampleRoutes) {
    test(`axe accessibility checks pass on ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: 1366, height: 768 });
      await page.goto(route);
      await page.waitForLoadState('networkidle');
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const serious = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      );
      expect(serious, `Serious/critical axe violations on ${route}: ${JSON.stringify(serious)}`).toEqual([]);
    });
  }
});

test.describe('Clarity, navigation, filters, and search', () => {
  test('newcomer can find "Why is there a Chhaya Sita?" in two taps from Home', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Bhoomija');
    await expect(page.locator('#three-lines-heading')).toBeVisible();

    // Tap 1: Key Questions path or direct link
    await page.locator('#path-questions a[href="/key-questions/"]').click();
    await expect(page).toHaveURL(/\/key-questions\/$/);

    // Tap 2: Chhaya Sita
    await page.locator('a[href="/key-questions/chhaya-sita/"]').first().click();
    await expect(page).toHaveURL(/\/key-questions\/chhaya-sita\/$/);
    await expect(page.locator('h1')).toContainText('Chhaya Sita');
  });

  test('phone bottom bar Menu and Contents open dialogs with >=44px targets', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto('/sita/');

    for (const selector of ['#mobile-menu-btn', '#mobile-search-btn', '#mobile-contents-btn']) {
      const box = await page.locator(selector).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }

    await page.locator('#mobile-menu-btn').click();
    await expect(page.locator('#mobile-menu-dialog')).toBeVisible();
    await page.locator('#mobile-menu-dialog [data-close-dialog]').click();

    await page.locator('#mobile-contents-btn').click();
    await expect(page.locator('#mobile-contents-dialog')).toBeVisible();
    await page.locator('#mobile-contents-dialog [data-close-dialog]').click();
  });

  test('Journey filters, Open all toggle, and Where I Differ source filter work', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/the-journey/');

    await page.locator('#filter-core').selectOption('C1');
    await expect(page.locator('#journey-filter-count')).not.toHaveText('Showing all 63 steps.');
    await page.locator('#journey-filter-reset').click();
    await expect(page.locator('#journey-filter-count')).toHaveText('Showing all 63 steps.');

    await page.locator('[data-open-all-btn]').click();
    const firstDetailsOpen = await page.locator('main details.entry-details').first().getAttribute('open');
    expect(firstDetailsOpen).not.toBeNull();

    await page.goto('/where-i-differ/');
    await page.locator('[data-cmp-filter="design"]').click();
    const visibleRows = await page.locator('tr[data-cmp-tags]:visible').count();
    expect(visibleRows).toBeGreaterThan(0);
    expect(visibleRows).toBeLessThan(22);
  });

  test('Pagefind search modal opens with "/" and returns labelled results', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto('/');
    await page.keyboard.press('/');
    await expect(page.locator('#search-dialog')).toBeVisible();
    await page.locator('#site-search-input').fill('Chhaya');
    await expect(page.locator('#search-results a').first()).toBeVisible({ timeout: 10000 });
  });

  test('content remains readable with JavaScript disabled and 404 renders cleanly', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:4329/sita/');
    await expect(page.locator('h1')).toContainText('Sita');
    await page.locator('details.entry-details summary').first().click();
    await expect(page.locator('details.entry-details .details-body').first()).toBeVisible();

    const resp404 = await page.goto('http://127.0.0.1:4329/nonexistent-page-check/');
    expect(resp404?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('Page not found');
    await context.close();
  });
});

test.describe('Visual screenshots across page types', () => {
  test('capture phone and laptop screenshots for visual review', async ({ page }) => {
    const shotsDir = path.join(process.cwd(), 'artifacts', 'screenshots');
    fs.mkdirSync(shotsDir, { recursive: true });

    const targets = [
      { slug: 'home', url: '/' },
      { slug: 'reading-sita', url: '/sita/' },
      { slug: 'timeline-journey', url: '/the-journey/' },
      { slug: 'comparison-differ', url: '/where-i-differ/' },
      { slug: 'schematic-map', url: '/map/' },
    ];

    for (const vp of [
      { label: 'phone', width: 360, height: 780 },
      { label: 'laptop', width: 1366, height: 768 },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const t of targets) {
        await page.goto(t.url);
        await page.waitForLoadState('networkidle');
        await page.screenshot({
          path: path.join(shotsDir, `${t.slug}-${vp.label}.png`),
          fullPage: false,
        });
      }
    }
  });
});
