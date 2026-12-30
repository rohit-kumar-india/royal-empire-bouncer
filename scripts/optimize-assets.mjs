/**
 * Asset pipeline — converts raw files in /resources into optimised web assets in /public/media.
 *   npm run assets
 * Images  -> WebP at 720w (-sm) and 1600w (-lg), never upscaled.
 * Videos  -> muted H.264 MP4 clips (540px wide, faststart) + WebP poster still in the image manifest.
 * To swap a photo: drop the new file in /resources, update the mapping below, rerun.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import ffmpegPath from 'ffmpeg-static';

const root = path.resolve(import.meta.dirname, '..');
const RES = path.join(root, 'resources');
const OUT_IMG = path.join(root, 'public', 'media', 'images');
const OUT_VID = path.join(root, 'public', 'media', 'video');
const TMP = path.join(root, 'node_modules', '.asset-tmp');
[OUT_IMG, OUT_VID, TMP].forEach((d) => fs.mkdirSync(d, { recursive: true }));

const files = fs.readdirSync(RES);
const find = (needle) => {
  const f = files.find((x) => x.includes(needle));
  if (!f) throw new Error(`Source not found: ${needle}`);
  return path.join(RES, f);
};

/** crop: fractions {top,bottom,left,right} trimmed off each edge */
const photos = [
  // Homepage hero (IMG_1420). Original is HEIC (iPhone); converted once to JPEG because sharp's prebuilt binary lacks HEVC.
  { src: find('IMG_1420-converted'), name: 'hero-team-night', quality: { sm: 66, lg: 62 }, lgWidth: 1400 },
  { src: find('file_000000000d5c'), name: 'gunman-detail' },
  { src: find('file_00000000357c'), name: 'airport-vip-team' },
  { src: find('file_00000000b49c'), name: 'female-bouncer-team' },
  { src: find('IMG-20260204-WA0003'), name: 'wedding-venue-bouncer' },
  { src: find('IMG-20260417-WA0007'), name: 'client-escort' },
  { src: find('IMG_20261030_203315'), name: 'vip-protection-duo' },
  { src: find('7.42.09 PM'), name: 'team-trio' },
  { src: find('8.06.36 PM'), name: 'celebrity-escort', crop: { bottom: 0.1 } },
  // Added Dec 2026 — vivo phone watermark trimmed from the bottom of the two hall line-up shots
  { src: find('IMG-20260430-WA0008'), name: 'male-bouncer-team', crop: { bottom: 0.085 } },
  { src: find('IMG-20260430-WA0011'), name: 'male-bouncer-lineup', crop: { bottom: 0.085 } },
  { src: find('IMG-20260312-WA0059'), name: 'wedding-stage-team' },
  { src: find('IMG-20251209-WA0005'), name: 'wedding-couple-guard' },
  { src: find('IMG-20260310-WA0005'), name: 'hotel-lobby-bouncer' },
  { src: find('Snapchat-1855206214'), name: 'armed-guard-portrait' },
  { src: find('IMG_7053-converted'), name: 'night-event-team', lgWidth: 1400 },
  { src: path.join(RES, 'stock', 'concert-crowd.jpg'), name: 'stock-concert-crowd' },
  { src: path.join(RES, 'stock', 'corporate-gathering.jpg'), name: 'stock-corporate-gathering' },
  { src: path.join(RES, 'stock', 'dark-audience.jpg'), name: 'stock-dark-audience' },
  { src: path.join(RES, 'stock', 'celebration-lights.jpg'), name: 'stock-celebration-lights' },
];

/** stills pulled from the reels: t = seconds, crop fractions remove burned-in captions */
const frames = [
  { src: find('VID-20261017-WA0009'), t: 3, name: 'night-venue-team' },
  { src: find('VID-20260112-WA0002'), t: 3, name: 'red-carpet-escort' },
  { src: find('VID-20261012-WA0038'), t: 1, name: 'convoy-crowd-control' },
  { src: find('shubhx1691'), t: 3, name: 'wedding-entry-lineup' },
  { src: find('shubhx1691'), t: 25, name: 'wedding-gate-team' },
  { src: find('Royal_Empire_bouncers_🥷'), t: 5, name: 'team-on-the-move', crop: { top: 0.14 } },
  { src: find('Sharda_Kapoor'), t: 5, name: 'airport-formation', crop: { top: 0.13, bottom: 0.12 } },
];

/** Full-length gallery clips (muted, played in the lightbox) + a poster still registered in the manifest */
const galleryVideos = [
  { src: find('Royal_Empire_bouncers_🥷'), name: 'gv-team-walk', start: 3, dur: 17, t: 5, crop: { top: 0.14 } },
  { src: find('Royal_Empire_bouncers_Patna'), name: 'gv-team-patna', start: 0, dur: 14, t: 2 },
  { src: find('अपना'), name: 'gv-apna-system', start: 0, dur: 12.4, t: 2 },
  { src: find('Sharda_Kapoor'), name: 'gv-celebrity-airport', start: 0, dur: 20, t: 5, crop: { top: 0.13, bottom: 0.12 } },
  { src: find('shubhx1691'), name: 'gv-wedding-entry', start: 0, dur: 20, t: 3 },
  { src: find('VID_20261229'), name: 'gv-wedding-walk', start: 0, dur: 20, t: 10 },
  { src: find('VID-20261218'), name: 'gv-venue-team', start: 3, dur: 19, t: 4 },
  { src: find('VID-20261017-WA0009'), name: 'gv-night-venue', start: 0, dur: 20, t: 3 },
  { src: find('VID-20260112-WA0002'), name: 'gv-red-carpet', start: 0, dur: 20, t: 3 },
  { src: find('VID-20261012-WA0038'), name: 'gv-convoy', start: 0, dur: 20, t: 1 },
];

const ff = (args) => execFileSync(ffmpegPath, ['-v', 'error', '-y', ...args], { stdio: 'inherit' });

async function exportImage(input, name, crop, opts = {}) {
  let img = sharp(input).rotate();
  const meta = await img.metadata();
  let { width: w, height: h } = meta;
  if (meta.orientation && meta.orientation >= 5) [w, h] = [h, w];
  if (crop) {
    const left = Math.round(w * (crop.left || 0));
    const top = Math.round(h * (crop.top || 0));
    const cw = Math.round(w * (1 - (crop.left || 0) - (crop.right || 0)));
    const ch = Math.round(h * (1 - (crop.top || 0) - (crop.bottom || 0)));
    img = img.extract({ left, top, width: cw, height: ch });
    w = cw; h = ch;
  }
  const buf = await img.toBuffer();
  for (const [suffix, width] of [['sm', 720], ['lg', opts.lgWidth ?? 1600]]) {
    await sharp(buf)
      .resize({ width: Math.min(width, w), withoutEnlargement: true })
      .webp({ quality: opts.quality?.[suffix] ?? (suffix === 'sm' ? 72 : 78), effort: 6 })
      .toFile(path.join(OUT_IMG, `${name}-${suffix}.webp`));
  }
  return { w, h };
}

const manifest = {};
for (const p of photos) manifest[p.name] = await exportImage(p.src, p.name, p.crop, p);
for (const f of frames) {
  const tmp = path.join(TMP, `${f.name}.png`);
  ff(['-ss', String(f.t), '-i', f.src, '-frames:v', '1', tmp]);
  manifest[f.name] = await exportImage(tmp, f.name, f.crop);
}

for (const v of galleryVideos) {
  ff(['-ss', String(v.start), '-t', String(v.dur), '-i', v.src, '-an',
    '-vf', "scale='min(540,iw)':-2,fps=30", '-c:v', 'libx264', '-profile:v', 'main',
    '-preset', 'slow', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(OUT_VID, `${v.name}.mp4`)]);
  const tmp = path.join(TMP, `${v.name}-poster.png`);
  ff(['-ss', String(v.t), '-i', v.src, '-frames:v', '1', tmp]);
  manifest[v.name] = await exportImage(tmp, v.name, v.crop);
}

// Brand crest (Regal Gold Bodyguard Crest.png) → trimmed WebP logo sizes + favicons
const OUT_BRAND = path.join(root, 'public', 'brand');
fs.mkdirSync(OUT_BRAND, { recursive: true });
const crestSrc = await sharp(find('Regal Gold Bodyguard Crest')).trim({ threshold: 10 }).png().toBuffer();
const crestMeta = await sharp(crestSrc).metadata();
for (const w of [56, 112, 224, 448]) {
  await sharp(crestSrc).resize({ width: w }).webp({ quality: 88, alphaQuality: 100, effort: 6 }).toFile(path.join(OUT_BRAND, `crest-${w}.webp`));
}
const squareIcon = async (size, pad, bg) => {
  const inner = Math.round(size * (1 - pad * 2));
  const icon = await sharp(crestSrc).resize({ width: inner, height: inner, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } }).composite([{ input: icon, gravity: 'centre' }]).png();
};
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
const black = { r: 9, g: 9, b: 9, alpha: 1 };
await (await squareIcon(32, 0, clear)).toFile(path.join(root, 'public', 'favicon-32.png'));
await (await squareIcon(192, 0.04, clear)).toFile(path.join(root, 'public', 'favicon-192.png'));
await (await squareIcon(180, 0.1, black)).toFile(path.join(root, 'public', 'apple-touch-icon.png'));
manifest['brand-crest'] = { w: crestMeta.width, h: crestMeta.height };

// Open Graph share image (1200x630) — team photo, darkened, with brand lockup
const og = await sharp(path.join(OUT_IMG, 'hero-team-night-lg.webp'))
  .resize(1200, 630, { fit: 'cover', position: 'centre' }).modulate({ brightness: 0.45, saturation: 0.6 }).toBuffer();
const ogText = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#C9A44C" stroke-opacity=".5"/>
  <text x="600" y="330" text-anchor="middle" font-family="Georgia, serif" font-size="64" fill="#F5F1E8" letter-spacing="5">ROYAL EMPIRE BOUNCER</text>
  <text x="600" y="395" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" fill="#C9A44C" letter-spacing="14">PATNA, BIHAR</text>
  <text x="600" y="470" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#E5C77A" letter-spacing="3">Bouncer, Bodyguard &amp; Event Security Services</text>
</svg>`);
const crest = await sharp(crestSrc).resize({ height: 170 }).png().toBuffer();
await sharp(og).composite([{ input: ogText }, { input: crest, left: 528, top: 70 }]).jpeg({ quality: 82 }).toFile(path.join(root, 'public', 'og-image.jpg'));

fs.writeFileSync(path.join(OUT_IMG, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log('Assets written:', Object.keys(manifest).length, 'images,', galleryVideos.length, 'videos');
