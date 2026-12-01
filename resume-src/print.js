// Prints resume.html to resume.pdf (one letter page) and a PNG preview.
const { chromium } = require('/Users/nicolo.lagravinese/noto/monorepo/node_modules/playwright');
const dir = __dirname; // run: node resume-src/print.js, then copy resume.pdf to ../Nicolo_Lagravinese_Resume.pdf
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 816, height: 1056 } });
  await p.goto('file://' + dir + '/resume.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const fit = await p.evaluate(() => { const pg = document.querySelector('.page'); return { content: pg.scrollHeight, page: pg.clientHeight, font: document.fonts.check('11pt Carlito') }; });
  console.log(fit);
  await p.pdf({ path: dir + '/resume.pdf', format: 'Letter', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await p.screenshot({ path: dir + '/resume.png', fullPage: false });
  await b.close();
})();
