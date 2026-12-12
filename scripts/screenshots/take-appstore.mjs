// Take the App Store screenshots of the iOS app from a local b.tree app.
//
// 1. Start the app with demo data: scripts/screenshots/start-app.sh <path to btree checkout>
// 2. Run: node scripts/screenshots/take-appstore.mjs [name ...]
// 3. Stop the app: scripts/screenshots/stop-app.sh
//
// The iOS app shows the web app in a web view, so the screenshots come from the
// web app with an iPhone or iPad user agent and the cookie of the iOS app.
// Each screenshot is taken in English and German, for iPhone 6.9" (1320 x 2868)
// and iPad 13" (2064 x 2752). Without names it takes all screenshots.
// Images go to <dir>/<locale>/<device>-<number>-<name>.png, with the App Store
// locales en-GB and de-DE. <dir> is SHOTS_APPSTORE_DIR, or the Git-ignored
// folder appstore-screenshots/. fastlane of the iOS app uploads the images from
// btree/apps/ios/fastlane/screenshots:
// SHOTS_APPSTORE_DIR=<btree checkout>/apps/ios/fastlane/screenshots node scripts/screenshots/take-appstore.mjs
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium, devices } from 'playwright';

import { APP_URL, DEMO, day, newAppContext, openDemo } from './demo.mjs';

const OUT_DIR = path.resolve(
  process.env.SHOTS_APPSTORE_DIR ??
    path.join(
      path.dirname(fileURLToPath(import.meta.url)),
      '../../appstore-screenshots',
    ),
);
// App Store locale of each demo language.
const LOCALES = { en: 'en-GB', de: 'de-DE' };

// The iOS app adds PWAShell to the user agent (apps/ios/btree/WebView.swift).
const DEVICES = {
  iphone: {
    viewport: { width: 440, height: 956 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    userAgent: `${devices['iPhone 15 Pro Max'].userAgent} PWAShell`,
  },
  ipad: {
    viewport: { width: 1032, height: 1376 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: `${devices['iPad Pro 11'].userAgent} PWAShell`,
  },
};

// Screenshots in the order of the App Store listing: name, route and an
// optional step before the screenshot. ctx has the ids from openDemo.
const SHOTS = [
  {
    name: 'calendar',
    route: () => '/',
    // The start page shows the current month. Go back to July of the demo season.
    prepare: async (page) => {
      const season = new Date(day('07-01'));
      const now = new Date();
      const months =
        (now.getFullYear() - season.getFullYear()) * 12 +
        now.getMonth() -
        season.getMonth();
      for (let i = 0; i < months; i++) {
        await page.locator('.calendar-toolbar-button').nth(1).click();
        await page.waitForTimeout(200);
      }
      await page.waitForLoadState('networkidle');
    },
  },
  {
    name: 'hive-record',
    route: (ctx) => `/detail/hive/${ctx.hive.id}`,
    // Open one inspection to show its details.
    prepare: (page) =>
      page
        .locator('.q-expansion-item .q-item')
        .filter({ hasText: day('06-14') })
        .first()
        .click(),
  },
  {
    name: 'quicktool',
    route: () => '/new/quicktool/checkup',
    // Select all hives of the first apiary and write a note.
    prepare: async (page, ctx) => {
      await page
        .locator('.q-field')
        .filter({ has: page.locator('.fa-location-dot') })
        .click();
      await page
        .locator('.q-menu .q-item, .q-dialog .q-item')
        .filter({ hasText: DEMO[ctx.lang].apiaries[0] })
        .click();
      await page.keyboard.press('Escape');
      // Queen and eggs seen.
      await page.locator('.q-checkbox').nth(0).click();
      await page.locator('.q-checkbox').nth(2).click();
      await page.locator('textarea').fill(DEMO[ctx.lang].notes.queen);
      await page.locator('textarea').blur();
      await page.evaluate(() => window.scrollTo(0, 0));
    },
  },
  {
    name: 'checkups',
    route: () => '/table/checkup',
    // Table settings the app keeps in localStorage: newest first, 20 rows, more columns.
    storage: {
      'table-sort-direction-checkup': true,
      'table-length-checkup': 20,
      'table-visible-checkup': [
        'date',
        'hive.name',
        'queen',
        'eggs',
        'broodframes',
        'honeyframes',
        'strong',
        'varroa',
        'done',
      ],
    },
  },
  {
    name: 'harvest-statistics',
    route: () => '/statistic/stats_harvest',
    // The types tab compares the honey types.
    prepare: (page) =>
      page.locator('.q-tabs').first().locator('.q-tab').nth(2).click(),
  },
];

async function takeShot(browser, shot, number, lang, device, demo) {
  const context = await newAppContext(
    browser,
    demo,
    DEVICES[device],
    shot.storage,
  );
  // The iOS app sets this cookie; the web app then hides payment.
  await context.addCookies([
    { name: 'app-platform', value: 'iOS App Store', url: APP_URL },
  ]);
  const page = await context.newPage();
  await page.goto(APP_URL + shot.route(demo));
  await page.waitForLoadState('networkidle');
  if (shot.prepare) {
    await shot.prepare(page, demo);
  }
  await page.waitForTimeout(800);
  const file = path.join(
    OUT_DIR,
    LOCALES[lang],
    `${device}-${String(number).padStart(2, '0')}-${shot.name}.png`,
  );
  await page.screenshot({ path: file });
  await context.close();
  return file;
}

const wanted = process.argv.slice(2);
const browser = await chromium.launch();
for (const lang of ['en', 'de']) {
  mkdirSync(path.join(OUT_DIR, LOCALES[lang]), { recursive: true });
  const demo = await openDemo(lang);
  for (const [index, shot] of SHOTS.entries()) {
    if (wanted.length && !wanted.includes(shot.name)) {
      continue;
    }
    for (const device of Object.keys(DEVICES)) {
      console.log(
        path.relative(
          process.cwd(),
          await takeShot(browser, shot, index + 1, lang, device, demo),
        ),
      );
    }
  }
}
await browser.close();
