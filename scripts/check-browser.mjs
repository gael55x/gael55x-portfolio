import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

// Run against `npm run build && npm start`. Chrome is optional; CI can install Chromium.
const baseURL = process.env.BASE_URL || 'http://127.0.0.1:3000';
const output = process.env.ARTIFACT_DIR || '/tmp/portfolio-browser-check';
const browser = await chromium.launch({
  ...(process.env.BROWSER_CHANNEL && { channel: process.env.BROWSER_CHANNEL }),
});
await mkdir(output, { recursive: true });
const errors = [];
const report = [];
const manifest = JSON.parse(await readFile('.next/react-loadable-manifest.json', 'utf8'));
const sceneFiles = Object.entries(manifest)
  .filter(([key]) => key.includes('badgeScene'))
  .flatMap(([, value]) => value.files);
const badgeEntryFile = sceneFiles[0];
assert(sceneFiles.length > 0, 'The optional 3D scene must be split into its own chunk');

try {
  const viewports = [
    ['desktop', 1440, 1000],
    ['laptop', 1280, 800],
    ['tablet', 768, 1024],
    ['mobile', 390, 844],
    ['short-mobile', 375, 667],
    ['small-mobile', 320, 740],
    ['small-tablet', 601, 900],
    ['breakpoint', 961, 900],
    ['wide', 1920, 1080],
  ];
  const checkViewport = async ([name, width, height]) => {
    const page = await (
      await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' })
    ).newPage();
    const requests = [];
    page.on('pageerror', (error) => errors.push(`${name}: ${error.message}`));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`${name}: ${message.text()}`);
    });
    page.on('request', (request) => requests.push(request.url()));
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('.employer').count(), 4);
    assert.equal(await page.locator('.tile').count(), 8);
    assert.equal(
      await page
        .locator('.employer strong')
        .allTextContents()
        .then((names) => names.filter((name) => name === 'BitWork Solutions').length),
      1,
      'Employment is shown once per company',
    );
    assert.match(
      await page.locator('.employer').filter({ hasText: 'BitWork Solutions' }).innerText(),
      /Aug 2023.*Present[\s\S]*Promoted to lead in May 2025/,
    );
    assert.match(await page.locator('#superfast3d').innerText(), /\$12,000 USD per year/);
    assert.equal(await page.locator('#superfast3d a').getAttribute('href'), '/work/superfast3d');
    assert.equal(
      await page.locator('#experience .employer').first().count(),
      1,
      'Existing experience bookmarks still reach employment history',
    );
    assert.equal(
      await page.locator('#hero-title').innerText(),
      'I ship production AI and security systems and publish the proof.',
    );
    assert.equal(await page.locator('canvas').count(), 0, 'Reduced motion avoids automatic WebGL');
    assert(
      !requests.some((url) => sceneFiles.some((file) => url.includes(file))),
      'Three.js must not load initially',
    );
    assert(
      await page
        .locator('.hero-actions')
        .evaluate((el) => el.getBoundingClientRect().bottom < innerHeight),
      'Primary CTAs should be in the first screen',
    );
    for (const [selector, skyline] of [
      ['.lake', 0.42],
      ['.contact', 0.42],
    ])
      assert(
        await page.locator(selector).evaluate((el, skyline) => {
          const photo = el.querySelector('img').getBoundingClientRect();
          const text = el.querySelector('.sky > :last-child').getBoundingClientRect();
          return text.bottom < photo.top + Math.max(photo.height, photo.width * 0.75) * skyline;
        }, skyline),
        `${name}: words in ${selector} stay in the sky`,
      );
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Skip to content');
    await page.keyboard.press('Enter');
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Work', exact: true })
      .click();
    await page.mouse.move(0, 0);
    // Next's hash navigation completes after the link click resolves.
    await page.waitForFunction(
      () =>
        Math.abs(
          document.querySelector('#work').getBoundingClientRect().top -
            document.querySelector('.site-header').getBoundingClientRect().bottom,
        ) <= 1,
    );
    for (const href of await page
      .locator('a[href^="#"], a[href^="/#"]')
      .evaluateAll((links) => links.map((a) => a.getAttribute('href')))) {
      assert(await page.locator(`[id="${href.split('#')[1]}"]`).count(), `Missing anchor ${href}`);
    }
    // Load all native lazy images before visual inspection and image checks.
    for (const image of await page.locator('main img').all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((img) => img.decode());
    }
    assert.equal(
      await page.locator('.study-stage img').evaluate((image) => {
        const sample = document.createElement('canvas');
        sample.width = sample.height = 1;
        const context = sample.getContext('2d');
        context.drawImage(image, 0, 0);
        return context.getImageData(0, 0, 1, 1).data[3];
      }),
      0,
      'The poster must be transparent so the background does not change on hover',
    );
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
      `${name}: horizontal overflow`,
    );
    for (const details of await page.locator('details').all()) {
      await details.locator('summary').focus();
      await page.keyboard.press('Enter');
      assert.equal(await details.getAttribute('open'), '', 'Disclosure opens from keyboard');
    }
    await page.evaluate(() => scrollTo(0, 0));
    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    assert.deepEqual(
      axe.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
      [],
      `${name}: accessibility violations`,
    );
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
      `${name}: expanded content overflows`,
    );
    await page.locator('details').evaluateAll((items) =>
      items.forEach((item) => {
        item.open = false;
      }),
    );
    await page
      .locator('summary')
      .last()
      .evaluate((el) => el.blur());
    await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({ path: `${output}/${name}-hero.png` });
    await page.screenshot({ path: `${output}/${name}-full.png`, fullPage: true });
    for (const id of ['work', 'open-source', 'writing', 'about', 'contact']) {
      await page.evaluate((id) => document.getElementById(id).scrollIntoView(), id);
      assert(
        await page
          .locator(`#${id} h2`)
          .evaluate(
            (el) =>
              el.getBoundingClientRect().top >=
              document.querySelector('.site-header').getBoundingClientRect().bottom,
          ),
        `${name}: ${id} heading must clear the sticky navigation`,
      );
      await page.screenshot({ path: `${output}/${name}-${id}.png` });
    }
    report.push({
      name,
      width,
      height,
      pageHeight: await page.evaluate(() => document.body.scrollHeight),
      accessibilityViolations: axe.violations.length,
    });
    await page.context().close();
  };
  for (let i = 0; i < viewports.length; i += 3)
    await Promise.all(viewports.slice(i, i + 3).map(checkViewport));

  const page = await (
    await browser.newContext({ viewport: { width: 1280, height: 900 } })
  ).newPage();
  page.on('pageerror', (error) => errors.push(`3D: ${error.message}`));
  await page.addInitScript(() => {
    const clear = WebGL2RenderingContext.prototype.clear;
    window.studyFrames = 0;
    WebGL2RenderingContext.prototype.clear = function (...args) {
      window.studyFrames += 1;
      return clear.apply(this, args);
    };
  });
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page
    .waitForFunction(() => document.querySelector('.fuji img').naturalWidth > 0, undefined, {
      timeout: 5000,
    })
    .catch(() => assert.fail('Fuji loads before it starts to rise'));
  if (
    await page.evaluate(
      () =>
        CSS.supports('interpolate-size: allow-keywords') &&
        CSS.supports('selector(details::details-content)'),
    )
  ) {
    const archive = page.locator('.archive');
    const closedHeight = await archive.evaluate((element) => element.offsetHeight);
    assert.equal(
      await archive.evaluate((el) =>
        getComputedStyle(el, '::details-content').transitionDuration.split(',')[0].trim(),
      ),
      '0.4s',
      'Normal motion enables the disclosure transition',
    );
    await archive.locator('summary').focus();
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => {
      const el = document.querySelector('.archive');
      return (
        el.querySelector('ul').getBoundingClientRect().bottom <= el.getBoundingClientRect().bottom
      );
    });
    await page.keyboard.press('Tab');
    assert(
      await archive
        .locator('a')
        .first()
        .evaluate((el) => el.matches(':focus-visible')),
    );
    assert.equal(
      await archive.evaluate((el) => getComputedStyle(el, '::details-content').overflowX),
      'visible',
      'Disclosure animation must not clip archive focus rings horizontally',
    );
    await archive
      .locator('a')
      .first()
      .evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.screenshot({ path: `${output}/desktop-archive-focus.png` });
    await archive.locator('summary').press('Enter');
    await page.waitForFunction(
      (height) => Math.abs(document.querySelector('.archive').offsetHeight - height) < 1,
      closedHeight,
    );
  }
  if (await page.evaluate(() => CSS.supports('animation-timeline: scroll()'))) {
    const studyTop = await page
      .locator('.pipeline')
      .evaluate((el) => el.getBoundingClientRect().top + scrollY);
    const stageBounds = await page.locator('.study-stage').boundingBox();
    // The second scroll puts the stage under this stationary pointer.
    await page.mouse.move(stageBounds.x + stageBounds.width / 2, 200);
    await page.evaluate(
      (top) => scrollTo({ top: top - innerHeight * 0.8, behavior: 'instant' }),
      studyTop,
    );
    await page.evaluate(() => new Promise(requestAnimationFrame));
    await page.evaluate((top) => scrollTo({ top: top - 150, behavior: 'instant' }), studyTop);
    await page.evaluate(() => new Promise(requestAnimationFrame));
    assert.equal(
      await page.locator('.study-stage canvas').count(),
      0,
      'Scrolling alone must not start the badge study',
    );
    // How far through a pinned scene the page is scrolled, from 0 to 1.
    const through = async (selector, progress) => {
      await page.locator(selector).evaluate((el, progress) => {
        const { top, height } = el.getBoundingClientRect();
        scrollTo({ top: top + scrollY + (height - innerHeight) * progress, behavior: 'instant' });
      }, progress);
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      );
    };
    const style = (selector, property) =>
      page
        .locator(selector)
        .first()
        .evaluate((el, property) => getComputedStyle(el)[property], property);
    const shows = (selector, [x, y]) =>
      page
        .locator(selector)
        .evaluate((el, [x, y]) => el.contains(document.elementFromPoint(x, y)), [x, y]);
    const headline = [900, 450];
    const firstWork = await page
      .locator('.pipeline')
      .evaluate((el) => (el.getBoundingClientRect().top + scrollY) / innerHeight);
    assert(firstWork <= 2.5, `The first project starts ${firstWork.toFixed(2)} screens down`);
    await through('.opening', 0);
    await page.locator('.next-frame').evaluate((el) =>
      Promise.all(
        el
          .getAnimations()
          .filter((motion) => motion instanceof CSSTransition)
          .map((motion) => motion.finished),
      ),
    );
    assert.equal(await style('.next-frame', 'opacity'), '0', 'The portrait first faces the camera');
    const tilt = page.locator('.next-frame').evaluate(
      (el) =>
        new Promise((resolve) => {
          el.addEventListener('transitionend', ({ elapsedTime }) => resolve(elapsedTime));
          setTimeout(() => resolve(0), 5000);
        }),
    );
    await through('.opening', 0.16);
    assert((await tilt) >= 0.5, 'One portrait eases into the other');
    assert.equal(await style('.next-frame', 'opacity'), '1', 'Scrolling on tilts the head');
    const face = await page.locator('.portrait').boundingBox();
    assert(face.y >= 60 && face.y + face.height <= 900, 'The head tilts while fully in view');
    const centre = [face.x + face.width / 2, face.y + face.height / 2];
    assert(await shows('.portrait', centre), 'Fuji waits for the tilt');
    await through('.opening', 0.53);
    assert(await shows('.fuji', centre), 'Fuji takes the place of the portrait');
    assert(!(await shows('.fuji', headline)), 'The headline is still readable');
    await through('.opening', 0.95);
    assert(await shows('.fuji', headline), 'Fuji fills the screen');
    await page.locator('.opening .button').focus();
    await page.keyboard.press('Tab');
    assert.equal(await style('.fuji', 'visibility'), 'hidden', 'Keyboard focus is never covered');
    await page.evaluate(() => document.activeElement.blur());
    const edgeAtMiddle = async (selector) => {
      await page
        .locator(selector)
        .evaluate((el) =>
          scrollBy({ top: el.getBoundingClientRect().top - 450, behavior: 'instant' }),
        );
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      );
    };
    await edgeAtMiddle('.lake');
    assert(!(await shows('.lake', [10, 700])), 'The lake starts inside the page margins');
    await page.locator('.lake').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
    await page.evaluate(() => new Promise(requestAnimationFrame));
    assert(await shows('.lake', [10, 700]), 'The lake opens to the edges');
    const settle = () =>
      page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      );
    // Where a tile's drawing is while the tile rises, and once it has arrived.
    const drawn = async (id, part, property) => {
      const states = [];
      for (const share of [0.85, 0.05]) {
        await page.locator(`[id="${id}"]`).evaluate((el, share) => {
          const { top } = el.getBoundingClientRect();
          scrollTo({ top: top + scrollY - innerHeight * share, behavior: 'instant' });
        }, share);
        await settle();
        states.push(await style(`[id="${id}"] ${part}`, property));
      }
      return states;
    };
    const still = ['none', 'matrix(1, 0, 0, 1, 0, 0)'];
    for (const [id, part] of [
      ['willed', '.art img'],
      ['8balldesigner', '.art img'],
      ['snapline', '.art-block'],
    ]) {
      const [rising, arrived] = await drawn(id, part, 'transform');
      assert(!still.includes(rising), `The ${id} picture starts unfinished`);
      assert(still.includes(arrived), `The ${id} picture finishes as you scroll`);
    }
    const [unseen, seen] = await drawn('grape', '.art-seen', 'opacity');
    assert(Number(unseen) > 0.5 && Number(seen) < 0.2, 'Grapes the agent has seen fade out');

    const train = async (section, share) => {
      await page.locator(`#${section}`).evaluate((el, share) => {
        const { top, height } = el.getBoundingClientRect();
        scrollTo({ top: top + scrollY - 60 + height * share, behavior: 'instant' });
      }, share);
      await settle();
      const { x, width } = await page.locator('.train').boundingBox();
      return x + width / 2;
    };
    const station = async (name) => {
      const { x, width } = await page
        .locator('.site-header a')
        .filter({ hasText: name })
        .boundingBox();
      return x + width / 2;
    };
    const near = (a, b) => Math.abs(a - b) < 2;
    assert(near(await train('work', 0.3), await station('Work')), 'The train waits at Work');
    assert.equal(
      await page.locator('.site-header [aria-current]').allTextContents().then(String),
      'Work',
    );
    const between = await train('open-source', -0.12);
    assert(
      between > (await station('Work')) + 5 && between < (await station('Open source')) - 5,
      'The train travels between stations',
    );
    assert(near(await train('about', 0.1), await station('About')), 'The train reaches About');

    await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
    await page.evaluate(() => new Promise(requestAnimationFrame));
    await page.screenshot({ path: `${output}/desktop-contact-motion.png` });
  }
  let releaseScene;
  const sceneGate = new Promise((resolve) => {
    releaseScene = resolve;
  });
  await page.route(`**/${badgeEntryFile}`, async (route) => {
    await sceneGate;
    await route.continue();
  });
  const trigger = page.getByRole('button', {
    name: 'Play the badge study: physical scan, detected geometry, production asset',
  });
  await trigger.hover();
  await page.getByRole('status').filter({ hasText: 'Loading the badge study' }).waitFor();
  assert.equal(
    await page.locator('.study-stage canvas').evaluate((el) => getComputedStyle(el).opacity),
    '0',
    'Slow 3D loading must leave the static poster visible',
  );
  assert(await page.locator('.study-stage img').isVisible());
  releaseScene();
  await page.getByRole('status').filter({ hasText: '3D ready' }).waitFor();
  const canvas = page.locator('.study-stage canvas');
  const firstScan = await canvas.screenshot();
  await page.waitForTimeout(2900);
  // The poster must not remain behind the transparent moving canvas.
  await page.waitForFunction(
    () => getComputedStyle(document.querySelector('.study-stage img')).opacity === '0',
  );
  assert.notDeepEqual(
    await canvas.screenshot(),
    firstScan,
    'Hover alone plays the scan-to-vector sequence',
  );
  const initial = await canvas.screenshot();
  const bounds = await trigger.boundingBox();
  const framesBeforeHover = await page.evaluate(() => window.studyFrames);
  await page.mouse.move(bounds.x + bounds.width * 0.8, bounds.y + bounds.height * 0.4, {
    steps: 30,
  });
  await page.waitForFunction((before) => window.studyFrames > before + 1, framesBeforeHover);
  await page.waitForTimeout(500);
  assert.notDeepEqual(
    await canvas.screenshot(),
    initial,
    'Hover must change the geometry without a click',
  );
  const settledFrames = await page.evaluate(() => window.studyFrames);
  await page.waitForTimeout(250);
  assert.equal(
    await page.evaluate(() => window.studyFrames),
    settledFrames,
    'Hover easing must stop rendering once settled',
  );
  await page.mouse.move(bounds.x + bounds.width * 0.2, bounds.y + bounds.height * 0.7);
  await canvas.evaluate((el) => {
    el.dataset.reuseCheck = 'original';
  });
  await page.mouse.move(0, 0);
  await page.waitForTimeout(700);
  const graceFrames = await page.evaluate(() => window.studyFrames);
  await page.waitForTimeout(250);
  assert.equal(
    await page.evaluate(() => window.studyFrames),
    graceFrames,
    'No rendering during the re-entry grace period',
  );
  await trigger.hover();
  assert.equal(
    await canvas.getAttribute('data-reuse-check'),
    'original',
    'Quick re-entry reuses the renderer',
  );
  await page.mouse.move(0, 0);
  await canvas.waitFor({ state: 'detached' });
  assert.equal(await canvas.count(), 0, 'Retraction releases WebGL');
  await trigger.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('status').filter({ hasText: '3D ready' }).waitFor();
  await page.waitForTimeout(2900);
  const keyboardInitial = await canvas.screenshot();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(1000);
  assert.notDeepEqual(
    await canvas.screenshot(),
    keyboardInitial,
    'Keyboard activation replays the scan',
  );
  await page.locator('.pipeline').scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${output}/desktop-3d.png` });
  const threeAxe = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  assert.deepEqual(
    threeAxe.violations.map((v) => v.id),
    [],
  );
  await page
    .locator('.study-stage canvas')
    .evaluate((canvas) =>
      canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true })),
    );
  await page.getByRole('status').filter({ hasText: 'interrupted' }).waitFor();
  assert.equal(await canvas.count(), 0, 'Context loss restores the static study');
  await page.close();

  const reduced = await (
    await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: 'reduce',
      hasTouch: true,
      isMobile: true,
    })
  ).newPage();
  await reduced.goto(baseURL);
  assert.equal(
    await reduced
      .locator('.tile')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName),
    'none',
    'Reduced motion disables section entry',
  );
  assert.equal(
    await reduced
      .locator('.archive')
      .evaluate((el) => getComputedStyle(el, '::details-content').transitionDuration),
    '0s',
    'Reduced motion disables disclosure transitions',
  );
  for (const selector of [
    '.site-header',
    '.portrait',
    '.fuji',
    '.lake',
    '.lake img',
    '.photo img',
    '.art img',
  ])
    assert.equal(
      await reduced
        .locator(selector)
        .first()
        .evaluate((el) => getComputedStyle(el).animationName),
      'none',
      `Reduced motion keeps ${selector} static`,
    );
  const reducedTrigger = reduced.getByRole('button', {
    name: 'Play the badge study: physical scan, detected geometry, production asset',
  });
  await reducedTrigger.hover();
  assert.equal(
    await reduced.locator('.study-stage canvas').count(),
    0,
    'Reduced motion does not activate 3D on hover',
  );
  await reducedTrigger.tap();
  await reduced.getByRole('status').filter({ hasText: '3D ready' }).waitFor();
  const touchInitial = await reduced.locator('.study-stage canvas').screenshot();
  await reducedTrigger.tap();
  assert.deepEqual(
    await reduced.locator('.study-stage canvas').screenshot(),
    touchInitial,
    'Reduced motion keeps a fixed endpoint on repeated taps',
  );
  assert.equal(await reduced.evaluate(() => document.documentElement.scrollWidth), 390);
  assert.equal(
    await reduced.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior),
    'auto',
  );
  await reduced.screenshot({ path: `${output}/mobile-3d.png` });
  await reduced.locator('.pipeline figcaption').tap();
  assert.equal(
    await reduced.locator('.study-stage canvas').count(),
    0,
    'Touching outside the study releases WebGL without relying on focus',
  );
  await reduced.close();

  const touch = await (
    await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    })
  ).newPage();
  await touch.goto(baseURL);
  await touch.evaluate(() => scrollTo({ top: innerHeight * 0.4, behavior: 'instant' }));
  await touch.waitForTimeout(100);
  const fuji = await touch.locator('.fuji img').boundingBox();
  assert(fuji.x <= 0 && fuji.x + fuji.width >= 390, 'Fuji covers the whole portrait on phones');
  const touchTrigger = touch.locator('.study-trigger');
  await touchTrigger.scrollIntoViewIfNeeded();
  assert.equal(
    await touch.locator('.study-stage canvas').count(),
    0,
    'Touch scrolling never starts the badge study',
  );
  await touchTrigger.tap();
  await touch.locator('.study-stage[data-phase="ready"]').waitFor();
  const touchStart = await touch.locator('.study-stage canvas').screenshot();
  await touch.waitForTimeout(2900);
  assert.notDeepEqual(
    await touch.locator('.study-stage canvas').screenshot(),
    touchStart,
    'A tap plays the full transformation',
  );
  await touchTrigger.tap();
  await touch.waitForTimeout(900);
  await touch.emulateMedia({ reducedMotion: 'reduce' });
  await touch.locator('.study-stage canvas').waitFor({ state: 'detached' });
  await touchTrigger.tap();
  await touch.locator('.study-stage[data-phase="ready"]').waitFor();
  await touch.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await touch.locator('.study-stage canvas').waitFor({ state: 'detached' });
  await touch.close();

  const zoom = await (
    await browser.newContext({ viewport: { width: 390, height: 844 } })
  ).newPage();
  await zoom.goto(baseURL);
  await zoom.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
  });
  assert.equal(
    await zoom.evaluate(() => document.documentElement.scrollWidth),
    390,
    '200% text must reflow without horizontal overflow',
  );
  await zoom.screenshot({ path: `${output}/mobile-text-200.png` });
  await zoom.close();

  const reader = await (
    await browser.newContext({ viewport: { width: 1280, height: 900 } })
  ).newPage();
  reader.on('pageerror', (error) => errors.push(`project page: ${error.message}`));
  await reader.goto(baseURL);
  const paths = await reader
    .locator('.tile h3 a')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  await Promise.all(
    paths.flatMap((path) =>
      [1280, 390].map(async (width) => {
        const project = await (
          await browser.newContext({ viewport: { width, height: 844 }, reducedMotion: 'reduce' })
        ).newPage();
        project.on('pageerror', (error) => errors.push(`${path}: ${error.message}`));
        assert.equal((await project.goto(baseURL + path)).status(), 200, path);
        assert.equal(await project.locator('h1').count(), 1);
        assert.equal(
          await project.locator('meta[property="og:image"]').count(),
          1,
          `${path} has a share picture`,
        );
        assert.equal(await project.evaluate(() => document.documentElement.scrollWidth), width);
        assert((await project.locator('.case-links a').count()) > 0 || path.endsWith('badge-guru'));
        const axe = await new AxeBuilder({ page: project })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        assert.deepEqual(
          axe.violations.map((v) => v.id),
          [],
          `${path}: accessibility violations`,
        );
        await project.context().close();
      }),
    ),
  );
  if (await reader.evaluate(() => 'onpagereveal' in window)) {
    await reader.addInitScript(() => {
      addEventListener('pagereveal', (event) => {
        window.carried = Boolean(event.viewTransition);
      });
    });
    await reader.locator('#willed a').click();
    await reader.waitForURL('**/work/willed');
    await reader.waitForFunction(() => window.carried !== undefined);
    assert(await reader.evaluate(() => window.carried), 'The picture carries into its page');
    assert.equal(
      await reader
        .locator('.case > .art')
        .evaluate((el) => getComputedStyle(el).viewTransitionName),
      'art-willed',
    );
  }
  assert.equal((await reader.request.get(`${baseURL}/work/not-a-project`)).status(), 404);
  await reader.close();

  const noWebGL = await (await browser.newContext()).newPage();
  await noWebGL.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.startsWith('webgl') ? null : original.call(this, type, ...args);
    };
  });
  await noWebGL.goto(baseURL);
  await noWebGL
    .getByRole('button', {
      name: 'Play the badge study: physical scan, detected geometry, production asset',
    })
    .click();
  await noWebGL.getByRole('status').filter({ hasText: 'unavailable' }).waitFor();
  assert.equal(await noWebGL.locator('.study-stage canvas').count(), 0);
  await noWebGL.close();

  const noJS = await (
    await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } })
  ).newPage();
  await noJS.goto(baseURL);
  assert(
    await noJS.locator('h1').evaluate((el) => {
      for (let node = el; node; node = node.parentElement)
        if (getComputedStyle(node).opacity === '0') return false;
      return true;
    }),
    'Headline must remain visible without hydration',
  );
  assert.equal(
    await noJS
      .getByRole('button', {
        name: 'Play the badge study: physical scan, detected geometry, production asset',
      })
      .isVisible(),
    false,
  );
  await noJS.locator('#projects summary').click();
  assert.equal(await noJS.locator('#projects').getAttribute('open'), '');
  for (const route of ['/robots.txt', '/sitemap.xml', '/opengraph-image.png', '/favicon.svg']) {
    assert.equal(
      (await noJS.request.get(`${baseURL}${route}`)).status(),
      200,
      `Metadata route ${route}`,
    );
  }
  assert.equal(
    await noJS.locator('link[rel="canonical"]').getAttribute('href'),
    'https://gailleamolong.vercel.app',
  );
  const resume = await noJS.request.get(`${baseURL}/assets/resume/Amolong_Gaille_Resume.pdf`);
  assert.equal(resume.status(), 200);
  assert.match(resume.headers()['content-type'], /pdf/);
  await noJS.screenshot({ path: `${output}/mobile-no-js.png` });
  const missing = await noJS.goto(`${baseURL}/not-a-page`);
  assert.equal(missing.status(), 404);
  await noJS.getByRole('link', { name: 'Back to the portfolio' }).click();
  assert.equal(new URL(noJS.url()).pathname, '/');
  await noJS.close();
  assert.deepEqual(errors, [], 'Unexpected browser errors');
  await writeFile(
    `${output}/report.json`,
    JSON.stringify({ viewports: report, errors, sceneFiles }, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        result: 'PASS',
        viewports: report,
        checks:
          'keyboard, anchors, disclosures, images, axe, overflow, 3D hover/keyboard/touch/context loss/unavailable fallback, no-JS, PDF, 404',
        output,
      },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
