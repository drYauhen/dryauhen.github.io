// Renders index.html (print styles) to Eugene-Goncharov-Resume.pdf.
// The web page and the PDF share one source: edit index.html, then run `npm run pdf`.
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(path.join(root, 'index.html')).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: 'print' });
const overflow = await page.evaluate(() =>
  [...document.querySelectorAll('.side, .main')].filter((el) => el.scrollHeight > el.clientHeight + 1).map((el) => el.className));
if (overflow.length) console.warn('Warning: content overflows the page in', overflow.join(', '));
await page.pdf({ path: path.join(root, 'Eugene-Goncharov-Resume.pdf'), preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log('Wrote Eugene-Goncharov-Resume.pdf');
