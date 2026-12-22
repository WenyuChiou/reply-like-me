// Rebuilds the README images. Needs Node, Playwright (Chromium) and the fonts
// Inter + Noto Sans TC / SC / JP installed, or FONT_CSS pointing at a CSS file with @font-face rules.
//   node assets/src/build.cjs
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const here = __dirname, out = path.join(here, '..');
const strings = JSON.parse(fs.readFileSync(path.join(here, 'strings.json'), 'utf8'));
const fontCss = process.env.FONT_CSS ? `<link rel="stylesheet" href="file://${path.resolve(process.env.FONT_CSS)}">` : '';
const pages = { cover: [1280, 664], steps: [1280, 640], flow: [1280, 1124], 'social-preview': [1280, 640] };

(async () => {
  const browser = await chromium.launch();
  for (const [name, [width, height]] of Object.entries(pages)) {
    const html = fs.readFileSync(path.join(here, `${name}.html`), 'utf8');
    for (const [lang, all] of Object.entries(strings)) {
      if (!all[name]) continue; // the social preview is English only
      const t = { ...all.common, ...all[name] };
      const filled = html.replace(/\{\{(\w+)\}\}/g, (_, k) => {
        if (!(k in t)) throw new Error(`${lang}/${name}: missing string "${k}"`);
        return t[k];
      }).replace('<!--fonts-->', fontCss);
      const tmp = path.join(here, `.${name}.${lang}.tmp.html`);
      fs.writeFileSync(tmp, filled);
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
      await page.goto('file://' + tmp);
      await page.evaluate(() => document.fonts.ready);
      // Fail loudly if any text spills out of its box.
      const spills = await page.evaluate(() => {
        const bad = [];
        for (const el of document.querySelectorAll('[data-fit]')) {
          const box = el.getBoundingClientRect();
          if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1) bad.push(el.dataset.fit);
          if (box.right > innerWidth || box.bottom > innerHeight) bad.push(el.dataset.fit + ' (off page)');
        }
        return bad;
      });
      if (spills.length) console.error(`OVERFLOW ${name}.${lang}: ${spills.join(', ')}`), process.exitCode = 1;
      const file = path.join(out, lang === 'en' ? `${name}.jpg` : `${name}.${lang}.jpg`);
      await page.screenshot({ path: file, type: 'jpeg', quality: 90 });
      await page.close();
      fs.unlinkSync(tmp);
      console.log(path.relative(process.cwd(), file));
    }
  }
  await browser.close();
})();
