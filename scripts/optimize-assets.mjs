/**
 * Asset pipeline — converts raw files in /resources into optimised web assets in /public/media.
 *   npm run assets
 * Images  -> WebP at 720w (-sm) and 1600w (-lg), never upscaled.
 * Videos  -> muted H.264 MP4 loops (max 960px tall, faststart) + WebP poster.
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
  { src: find('file_000000000d5c'), name: 'gunman-detail' },
  { src: find('file_00000000357c'), name: 'airport-vip-team' },
  { src: find('file_00000000b49c'), name: 'female-bouncer-team' },
  { src: find('IMG-20260204-WA0003'), name: 'wedding-venue-bouncer' },
  { src: find('IMG-20260417-WA0007'), name: 'client-escort' },
  { src: find('IMG_20261030_203315'), name: 'vip-protection-duo' },
  { src: find('7.42.09 PM'), name: 'team-trio' },
  { src: find('8.06.36 PM'), name: 'celebrity-escort', crop: { bottom: 0.1 } },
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
  { src: find('Royal_Empire_bouncers_'), t: 5, name: 'team-on-the-move', crop: { top: 0.14 } },
  { src: find('Sharda_Kapoor'), t: 5, name: 'airport-formation', crop: { top: 0.13, bottom: 0.12 } },
];

const videos = [
  { src: find('VID-20261017-WA0009'), name: 'hero-night-team', start: 0, dur: 6.8 },
  { src: find('Royal_Empire_bouncers_'), name: 'reel-team-walk', start: 3, dur: 10 },
  { src: find('shubhx1691'), name: 'reel-wedding-entry', start: 1, dur: 12 },
  { src: find('VID-20260112-WA0002'), name: 'reel-red-carpet', start: 0, dur: 10 },
  { src: find('VID-20261012-WA0038'), name: 'reel-convoy', start: 0, dur: 4.2 },
];

const ff = (args) => execFileSync(ffmpegPath, ['-v', 'error', '-y', ...args], { stdio: 'inherit' });

async function exportImage(input, name, crop) {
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
  for (const [suffix, width] of [['sm', 720], ['lg', 1600]]) {
    await sharp(buf)
      .resize({ width: Math.min(width, w), withoutEnlargement: true })
      .webp({ quality: suffix === 'sm' ? 72 : 78, effort: 5 })
      .toFile(path.join(OUT_IMG, `${name}-${suffix}.webp`));
  }
  return { w, h };
}

const manifest = {};
for (const p of photos) manifest[p.name] = await exportImage(p.src, p.name, p.crop);
for (const f of frames) {
  const tmp = path.join(TMP, `${f.name}.png`);
  ff(['-ss', String(f.t), '-i', f.src, '-frames:v', '1', tmp]);
  manifest[f.name] = await exportImage(tmp, f.name, f.crop);
}
for (const v of videos) {
  const out = path.join(OUT_VID, `${v.name}.mp4`);
  ff(['-ss', String(v.start), '-t', String(v.dur), '-i', v.src, '-an',
    '-vf', "scale='min(540,iw)':-2,fps=30", '-c:v', 'libx264', '-profile:v', 'main',
    '-preset', 'slow', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
  const tmp = path.join(TMP, `${v.name}-poster.png`);
  ff(['-ss', String(v.start + 0.5), '-i', v.src, '-frames:v', '1', tmp]);
  await sharp(tmp).resize({ width: 540 }).webp({ quality: 70 }).toFile(path.join(OUT_VID, `${v.name}-poster.webp`));
}

// Open Graph share image (1200x630) — team photo, darkened, with brand lockup
const og = await sharp(path.join(OUT_IMG, 'vip-protection-duo-lg.webp'))
  .resize(1200, 630, { fit: 'cover', position: 'top' }).modulate({ brightness: 0.45, saturation: 0.6 }).toBuffer();
const ogText = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#C9A44C" stroke-opacity=".5"/>
  <text x="600" y="290" text-anchor="middle" font-family="Georgia, serif" font-size="76" fill="#F5F1E8" letter-spacing="6">ROYAL EMPIRE</text>
  <text x="600" y="360" text-anchor="middle" font-family="Arial, sans-serif" font-size="26" fill="#C9A44C" letter-spacing="14">BOUNCER · PATNA, BIHAR</text>
  <text x="600" y="440" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#E5C77A" letter-spacing="3">Bouncer, Bodyguard &amp; Event Security Services</text>
</svg>`);
await sharp(og).composite([{ input: ogText }]).jpeg({ quality: 82 }).toFile(path.join(root, 'public', 'og-image.jpg'));

fs.writeFileSync(path.join(OUT_IMG, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log('Assets written:', Object.keys(manifest).length, 'images,', videos.length, 'videos');
