// Take the store screenshots of the iOS app (App Store) or of the Android app
// (Play Store) from a local b.tree app.
//
// 1. Start the app with demo data: scripts/screenshots/start-app.sh <path to btree checkout>
// 2. Run: node scripts/screenshots/take-appstore.mjs [--android] [name ...]
// 3. Stop the app: scripts/screenshots/stop-app.sh
//
// Both apps show the web app, so the screenshots come from the web app with
// the user agent of the device. Each screenshot is taken in English and German,
// with the store locales en-GB and de-DE. Without names it takes all screenshots.
//
// iOS: the user agent and the cookie of the iOS app, for iPhone 6.9"
// (1320 x 2868) and iPad 13" (2064 x 2752). Images go to
// <dir>/<locale>/<device>-<number>-<name>.png. <dir> is SHOTS_APPSTORE_DIR, or
// the Git-ignored folder appstore-screenshots/. fastlane of the iOS app uploads
// the images from btree/apps/ios/fastlane/screenshots:
// SHOTS_APPSTORE_DIR=<btree checkout>/apps/ios/fastlane/screenshots node scripts/screenshots/take-appstore.mjs
//
// Android (--android): an Android user agent and no cookie, so the web app
// shows payment as in the TWA. Sizes: phone (1080 x 1920), 7" tablet
// (1200 x 1920) and 10" tablet (1600 x 2560). The Play Store rejects images
// with a long side of more than twice the short side. Images go to
// <dir>/<locale>/images/<type>Screenshots/<number>-<name>.png, and the feature
// graphic (1024 x 500) to <dir>/<locale>/images/featureGraphic.png. The feature
// graphic shows the first phone screenshot; the name feature-graphic makes only
// the feature graphic. <dir> is SHOTS_PLAYSTORE_DIR, or the Git-ignored folder
// playstore-screenshots/. fastlane of the Android app uploads the images from
// btree/apps/android/fastlane/metadata/android:
// SHOTS_PLAYSTORE_DIR=<btree checkout>/apps/android/fastlane/metadata/android node scripts/screenshots/take-appstore.mjs --android
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium, devices } from 'playwright';

import { APP_URL, DEMO, day, newAppContext, openDemo } from './demo.mjs';

const ANDROID = process.argv.includes('--android');
const REPO_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..',
);
const OUT_DIR = path.resolve(
  ANDROID
    ? (process.env.SHOTS_PLAYSTORE_DIR ??
        path.join(REPO_DIR, 'playstore-screenshots'))
    : (process.env.SHOTS_APPSTORE_DIR ??
        path.join(REPO_DIR, 'appstore-screenshots')),
);
// Store locale of each demo language.
const LOCALES = { en: 'en-GB', de: 'de-DE' };

// The iOS app adds PWAShell to the user agent (apps/ios/btree/WebView.swift).
const IOS_DEVICES = {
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

// Android devices, with the screenshot folder of fastlane supply.
const ANDROID_DEVICES = {
  phone: {
    viewport: { width: 432, height: 768 },
    deviceScaleFactor: 2.5,
    isMobile: true,
    hasTouch: true,
    userAgent: devices['Pixel 7'].userAgent,
    folder: 'phoneScreenshots',
  },
  sevenInch: {
    viewport: { width: 600, height: 960 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: devices['Galaxy Tab S9'].userAgent,
    folder: 'sevenInchScreenshots',
  },
  tenInch: {
    viewport: { width: 800, height: 1280 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: devices['Galaxy Tab S9'].userAgent,
    folder: 'tenInchScreenshots',
  },
};

const DEVICES = ANDROID ? ANDROID_DEVICES : IOS_DEVICES;

// Texts of the feature graphic.
const FEATURE_TEXT = {
  en: {
    title: 'Beekeeping management software',
    text: 'Apiaries, colonies, inspections, treatments and harvests in one place.',
  },
  de: {
    title: 'Imkersoftware zur Imkereiverwaltung',
    text: 'Bienenstände, Völker, Kontrollen, Behandlungen und Ernten an einem Ort.',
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

// Path of a screenshot in the folder layout of the store.
function shotFile(lang, device, number, name) {
  const nn = String(number).padStart(2, '0');
  if (ANDROID) {
    return path.join(
      OUT_DIR,
      LOCALES[lang],
      'images',
      DEVICES[device].folder,
      `${nn}-${name}.png`,
    );
  }
  return path.join(OUT_DIR, LOCALES[lang], `${device}-${nn}-${name}.png`);
}

async function takeShot(browser, shot, number, lang, device, demo) {
  const { folder: _folder, ...options } = DEVICES[device];
  const context = await newAppContext(browser, demo, options, shot.storage);
  if (!ANDROID) {
    // The iOS app sets this cookie; the web app then hides payment.
    await context.addCookies([
      { name: 'app-platform', value: 'iOS App Store', url: APP_URL },
    ]);
  }
  const page = await context.newPage();
  await page.goto(APP_URL + shot.route(demo));
  await page.waitForLoadState('networkidle');
  if (shot.prepare) {
    await shot.prepare(page, demo);
  }
  await page.waitForTimeout(800);
  const file = shotFile(lang, device, number, shot.name);
  mkdirSync(path.dirname(file), { recursive: true });
  await page.screenshot({ path: file });
  await context.close();
  return file;
}

const dataUrl = (file) =>
  `data:image/png;base64,${readFileSync(file).toString('base64')}`;

// Feature graphic of the Play Store (1024 x 500): logo and texts on the left,
// the first phone screenshot on the right.
async function takeFeatureGraphic(browser, lang) {
  const screenshot = shotFile(lang, 'phone', 1, SHOTS[0].name);
  if (!existsSync(screenshot)) {
    throw new Error(
      `${screenshot} is missing. Take the screenshot ${SHOTS[0].name} first.`,
    );
  }
  const logo = path.join(REPO_DIR, 'packages/btree_info/src/images/logo.png');
  const { title, text } = FEATURE_TEXT[lang];
  const page = await browser.newPage({
    viewport: { width: 1024, height: 500 },
  });
  await page.setContent(`
    <body style="margin: 0; width: 1024px; height: 500px; overflow: hidden;
      position: relative; background: linear-gradient(135deg, #f5f7fa, #dcefe8);
      font-family: -apple-system, 'Helvetica Neue', Arial, sans-serif;">
      <div style="position: absolute; left: 64px; top: 0; bottom: 0; width: 520px;
        display: flex; flex-direction: column; justify-content: center; gap: 24px;">
        <div style="display: flex; align-items: center; gap: 20px;">
          <img src="${dataUrl(logo)}" style="width: 96px; height: 96px;">
          <span style="font-size: 72px; font-weight: 700; color: #1f2d27;">b.tree</span>
        </div>
        <div style="font-size: 40px; font-weight: 700; line-height: 1.15;
          color: #2b957a;">${title}</div>
        <div style="font-size: 24px; line-height: 1.35; color: #44544e;">${text}</div>
      </div>
      <img src="${dataUrl(screenshot)}" style="position: absolute; right: 72px;
        top: 48px; width: 300px; border: 8px solid #1f2d27; border-radius: 32px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);">
    </body>`);
  const file = path.join(
    OUT_DIR,
    LOCALES[lang],
    'images',
    'featureGraphic.png',
  );
  mkdirSync(path.dirname(file), { recursive: true });
  await page.screenshot({ path: file });
  await page.close();
  return file;
}

const wanted = process.argv.slice(2).filter((arg) => arg !== '--android');
const browser = await chromium.launch();
for (const lang of ['en', 'de']) {
  const shots = SHOTS.filter(
    (shot) => !wanted.length || wanted.includes(shot.name),
  );
  if (shots.length) {
    const demo = await openDemo(lang);
    for (const shot of shots) {
      for (const device of Object.keys(DEVICES)) {
        const number = SHOTS.indexOf(shot) + 1;
        console.log(
          path.relative(
            process.cwd(),
            await takeShot(browser, shot, number, lang, device, demo),
          ),
        );
      }
    }
  }
  if (ANDROID && (!wanted.length || wanted.includes('feature-graphic'))) {
    console.log(
      path.relative(process.cwd(), await takeFeatureGraphic(browser, lang)),
    );
  }
}
await browser.close();
