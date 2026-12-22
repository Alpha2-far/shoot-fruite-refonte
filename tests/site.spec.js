const { test, expect } = require('@playwright/test');

test.describe('Couture 1 — Hero Autoplay & contrôles manuels', () => {
  test('l’autoplay avance les parfums sans interaction et les flèches répondent', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const sub = page.locator('#hero-sub');
    await expect(sub).toContainText('01 / 08');

    // Autoplay (~3.2s) sans rien toucher
    await expect(sub).toContainText('02 / 08', { timeout: 5000 });

    // Contrôles manuels ← et →
    await page.locator('#hero-next').click();
    await expect(sub).toContainText('03 / 08');

    await page.locator('#hero-prev').click();
    await expect(sub).toContainText('02 / 08');
  });
});

test.describe('Couture 2 — Hero transition au défilement haut ↔ bas', () => {
  test('bascule éventail → Showcase à la descente, dévoile le fruit sans chevaucher le texte, puis revient à l’éventail et reprend l’autoplay en remontant', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const sticky = page.locator('#hero-sticky');
    const fruitCard = page.locator('#hero-fruit-card');
    const info = page.locator('#hero-showcase-info');

    // Au départ (y = 0) : mode éventail
    await expect(sticky).not.toHaveClass(/is-showcase/);

    // Descente dans le Hero Showcase
    await page.evaluate(() => window.scrollTo({ top: 1800, behavior: 'instant' }));
    await expect(sticky).toHaveClass(/is-showcase/, { timeout: 3000 });

    // La carte fruit doit se dévoiler (clip-path != inset(100%...)) et rester dans le viewport sans chevaucher le texte
    await expect.poll(async () => {
      return page.evaluate(() => {
        const clip = getComputedStyle(document.getElementById('hero-fruit-card')).clipPath;
        const fc = document.getElementById('hero-fruit-card').getBoundingClientRect();
        const inf = document.getElementById('hero-showcase-info').getBoundingClientRect();
        return {
          clip,
          insideViewport: fc.left >= 0 && fc.right <= window.innerWidth && fc.top >= 0 && fc.bottom <= window.innerHeight,
          noOverlapText: inf.right <= fc.left || fc.right <= inf.left || fc.bottom <= inf.top || inf.bottom <= fc.top,
        };
      });
    }, { timeout: 3000 }).toMatchObject({
      insideViewport: true,
      noOverlapText: true,
    });

    const clipValue = await fruitCard.evaluate(el => getComputedStyle(el).clipPath);
    expect(clipValue).not.toContain('100%');
    await expect(info).toBeVisible();

    // Descente jusqu'à la fin puis remontée complète à y = 0
    await page.evaluate(() => window.scrollTo({ top: 9500, behavior: 'instant' }));
    await page.waitForTimeout(300);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

    await expect(sticky).not.toHaveClass(/is-showcase/, { timeout: 3000 });

    // L'autoplay doit reprendre automatiquement après retour en haut
    const subBefore = await page.locator('#hero-sub').textContent();
    await expect.poll(() => page.locator('#hero-sub').textContent(), { timeout: 5500 }).not.toBe(subBefore);
  });

  test('mobile 360×640 : mode Showcase sans chevauchement entre carte fruit, texte et points', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const sticky = page.locator('#hero-sticky');
    await page.evaluate(() => window.scrollTo({ top: 1400, behavior: 'instant' }));
    await expect(sticky).toHaveClass(/is-showcase/, { timeout: 3000 });

    await expect.poll(async () => {
      return page.evaluate(() => {
        const fc = document.getElementById('hero-fruit-card').getBoundingClientRect();
        const inf = document.getElementById('hero-showcase-info').getBoundingClientRect();
        const dots = document.getElementById('hero-side-dots').getBoundingClientRect();
        return {
          noOverlapCardInfo: fc.bottom <= inf.top,
          noOverlapInfoDots: inf.bottom <= dots.top,
          dotsInViewport: dots.bottom <= window.innerHeight,
        };
      });
    }, { timeout: 3000 }).toEqual({
      noOverlapCardInfo: true,
      noOverlapInfoDots: true,
      dotsInViewport: true,
    });
  });
});

test.describe('Couture 3 — Statement : glissement horizontal opposé & lisibilité', () => {
  test('les deux lignes glissent en sens opposé au défilement sur desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'load' });

    const sectionTop = await page.locator('#statement').evaluate(el => el.getBoundingClientRect().top + window.scrollY);

    const readState = () => page.evaluate(() => {
      const mTop = new DOMMatrixReadOnly(getComputedStyle(document.querySelector('.statement-line--light')).transform);
      const mBot = new DOMMatrixReadOnly(getComputedStyle(document.querySelector('.statement-line--amber')).transform);
      const r = document.getElementById('statement').getBoundingClientRect();
      return {
        scrollY: window.scrollY,
        rTop: Math.round(r.top),
        rBot: Math.round(r.bottom),
        topX: mTop.m41,
        botX: mBot.m41,
        varTx: document.querySelector('.statement-line--light').style.getPropertyValue('--stmt-tx'),
      };
    });

    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), sectionTop - 450);
    await page.waitForTimeout(150);
    const before = await readState();

    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), sectionTop + 250);
    await page.waitForTimeout(150);
    const after = await readState();

    // La ligne du haut doit se déplacer vers la gauche (delta négatif) et celle du bas vers la droite (delta positif)
    const deltaTop = after.topX - before.topX;
    const deltaBot = after.botX - before.botX;
    expect(deltaTop, `sectionTop=${sectionTop} before=${JSON.stringify(before)} after=${JSON.stringify(after)}`).toBeLessThan(-10);
    expect(deltaBot).toBeGreaterThan(10);
    expect(Math.sign(deltaTop)).toBe(-Math.sign(deltaBot));
  });

  test('les deux lignes restent dans les bornes de l’écran sur mobile 390×844 et aucun scroll horizontal n’est créé', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    await page.locator('#statement').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);

    const check = await page.evaluate(() => {
      const top = document.querySelector('.statement-line--light').getBoundingClientRect();
      const bot = document.querySelector('.statement-line--amber').getBoundingClientRect();
      return {
        docOverflow: document.documentElement.scrollWidth > window.innerWidth,
        topFits: top.left >= -2 && top.right <= window.innerWidth + 2,
        botFits: bot.left >= -2 && bot.right <= window.innerWidth + 2,
        topLeft: Math.round(top.left),
        topRight: Math.round(top.right),
        botLeft: Math.round(bot.left),
        botRight: Math.round(bot.right),
        vw: window.innerWidth,
      };
    });

    expect(check.docOverflow).toBe(false);
    expect(check.topFits, `top: [${check.topLeft}, ${check.topRight}] / vw ${check.vw}`).toBe(true);
    expect(check.botFits, `bot: [${check.botLeft}, ${check.botRight}] / vw ${check.vw}`).toBe(true);
  });
});

test.describe('Couture 4 — Sections #why, #range, #faq, #commander, mobile & SEO', () => {
  test('interactions #why, #faq, pré-sélection #range → #commander, zéro image cassée et footer sans liens SEO visibles', async ({ page, request }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'load' });

    // Zéro débordement horizontal et zéro image cassée
    const audit = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      brokenImgs: [...document.querySelectorAll('img')]
        .filter(img => !img.complete || img.naturalWidth === 0)
        .map(img => img.getAttribute('src')),
    }));
    expect(audit.overflowX).toBe(false);
    expect(audit.brokenImgs).toEqual([]);

    // Onglets #why
    await page.locator('[data-why="2"]').click();
    await expect(page.locator('#why-eyebrow')).toContainText('03 / 04');
    await expect(page.locator('#why-title')).toContainText('Canette');

    // Pré-sélection #range → #commander
    await page.locator('.flavour-card[data-flavour="Bissap"]').click();
    await expect(page.locator('#order-flavour')).toHaveValue('Bissap');

    // Accordéon FAQ
    const secondTrigger = page.locator('.faq-trigger').nth(1);
    await expect(secondTrigger).toHaveAttribute('aria-expanded', 'false');
    await secondTrigger.click();
    await expect(secondTrigger).toHaveAttribute('aria-expanded', 'true');
    await secondTrigger.click();
    await expect(secondTrigger).toHaveAttribute('aria-expanded', 'false');

    // Absence de liens SEO visibles dans <footer>
    const footerText = await page.locator('footer').textContent();
    for (const file of ['sitemap.xml', 'sitemap.md', 'rss.xml', 'llms.txt']) {
      expect(footerText).not.toContain(file);
      const res = await request.get(`/${file}`);
      expect(res.status(), `/${file}`).toBe(200);
    }
  });

  test('menu mobile ouvrable/fermable et zéro débordement sur 390×844', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'load' });

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);

    const toggle = page.locator('.menu-toggle');
    const menu = page.locator('#mobile-menu');

    await toggle.click();
    await expect(menu).toHaveClass(/is-open/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');

    await toggle.click();
    await expect(menu).not.toHaveClass(/is-open/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
