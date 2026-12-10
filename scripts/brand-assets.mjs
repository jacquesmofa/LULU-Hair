#!/usr/bin/env node
/**
 * Makes the favicon PNGs and the default share card (public/social/lulu-hair-share.jpg)
 * from public/favicon.svg, Lulu's own photo and the site's fonts, with headless Chrome.
 * Run by hand after a brand change: node scripts/brand-assets.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const root = process.cwd();
const svg = fs.readFileSync(path.join(root, 'public/favicon.svg'), 'utf8');
const b64 = (p, type) => `data:${type};base64,${fs.readFileSync(path.join(root, p)).toString('base64')}`;
const font = (p) => b64(`node_modules/${p}`, 'font/woff2');
const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => fs.existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const page = await browser.newPage();

for (const [name, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
  await page.screenshot({ path: path.join(root, 'public', name), omitBackground: true });
}

const crown = `<svg viewBox="0 0 48 30" width="54" height="34"><defs><linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4E3BC"/><stop offset=".5" stop-color="#CFA65E"/><stop offset="1" stop-color="#9C7533"/></linearGradient></defs><path d="M4 26h40l3-18-11 8L24 3 12 16 1 8z" fill="url(#c)"/><rect x="4" y="26" width="40" height="3" rx="1.5" fill="url(#c)"/></svg>`;
await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<html><head><style>
@font-face{font-family:Gloock;src:url(${font('@fontsource/gloock/files/gloock-latin-400-normal.woff2')})}
@font-face{font-family:Urbanist;src:url(${font('@fontsource-variable/urbanist/files/urbanist-latin-wght-normal.woff2')});font-weight:100 900}
@font-face{font-family:Allura;src:url(${font('@fontsource/allura/files/allura-latin-400-normal.woff2')})}
body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;font-family:Urbanist;background:radial-gradient(900px 500px at 90% -10%,#E4D7F1,transparent 60%),#FCFAF7;color:#21152A}
.arch{position:absolute;right:90px;top:50px;width:380px;height:530px;padding:10px;border-radius:999px 999px 30px 30px;background:linear-gradient(160deg,#F4E3BC,#CFA65E 40%,#EBD29C 70%,#B88E45);box-shadow:0 40px 80px -40px rgba(35,19,47,.6)}
.arch div{width:100%;height:100%;border-radius:999px 999px 22px 22px;background:url(${b64('public/media/lulu/boho-curly-braids.webp', 'image/webp')}) center 30%/cover}
.back{position:absolute;right:40px;top:110px;width:320px;height:470px;border-radius:999px 999px 30px 30px;background:#E4D7F1}
</style></head><body>
<div class="back"></div><div class="arch"><div></div></div>
<div style="position:absolute;left:90px;top:96px">${crown}</div>
<div style="position:absolute;left:84px;top:118px;font-family:Allura;font-size:150px;line-height:1;color:#5B2D8E;-webkit-text-stroke:1.4px #5B2D8E">Lulu Hair</div>
<div style="position:absolute;left:92px;top:300px;font-weight:700;letter-spacing:.3em;font-size:20px;color:#86642A">TRESSES • PERRUQUES • EXTENSIONS</div>
<div style="position:absolute;left:90px;top:352px;font-family:Gloock;font-size:44px;line-height:1.12;width:580px">L'art de la tresse,<br><span style="color:#5B2D8E">à Montréal &amp; Brampton.</span></div>
<div style="position:absolute;left:92px;bottom:70px;font-family:Allura;font-size:50px;color:#86642A">Belle Confiance Toujours</div>
</body></html>`);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(root, 'public/social/lulu-hair-share.jpg'), type: 'jpeg', quality: 86 });
await browser.close();
console.log('brand assets written');
