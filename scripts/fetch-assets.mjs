// Downloads the original vitruvianbali.com media into /public/media and
// prepares web-ready versions (resized photos, cropped logo emblem, favicon).
// Usage: node scripts/fetch-assets.mjs
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ORIGIN = "https://vitruvianbali.com/wp-content/uploads/";
const OUT = path.resolve("public/media");
const RAW = path.resolve(".assets-raw");

/** [output path (relative to public/media), source path (relative to uploads/)] */
const PHOTOS = [
  ["studio/reformer-row.jpg", "2024/08/DSC01436-scaled.jpeg"],
  ["studio/side-stretch.jpg", "2024/12/DSC00554-scaled-1.jpeg"],
  ["studio/hands-on.jpg", "2026/08/DSC00655-4-scaled.jpg"],
  ["studio/training-1.jpg", "2026/08/DSC00496-scaled.jpg"],
  ["studio/training-2.jpg", "2026/08/DSC00121-scaled.jpg"],
  ["studio/klook-ready.jpg", "2026/10/pilates-klook-ready.jpg"],
  ["studio/klook-wide.jpg", "2026/10/pilates-klook-1600x1000-1-1.jpg"],
  ["studio/klook-photo.jpg", "2026/10/vitruvian-klook-photo-scaled.png"],
  ["studio/session-a.jpg", "2026/10/WhatsApp-Image-2026-10-01-at-4.48.45-PM-2-1.jpeg"],
  ["studio/session-b.jpg", "2026/10/WhatsApp-Image-2026-10-01-at-4.48.45-PM-5.jpeg"],
  ["studio/session-c.jpg", "2026/10/WhatsApp-Image-2026-10-01-at-4.48.45-PM-6.jpeg"],
  ["studio/session-d.jpg", "2026/10/WhatsApp-Image-2026-10-01-at-4.48.45-PM-8.jpeg"],
  ["team/raysa.jpg", "2024/08/1.jpg"],
  ["team/marcella.jpg", "2024/08/3.jpg"],
  ["team/nistriyani.jpg", "2024/08/5.jpg"],
  ["team/kristian.jpg", "2024/08/8.jpg"],
  ["trainers/khingporn.jpg", "2026/08/khingporn-promruang-2.jpg"],
  ["trainers/laurentia.jpg", "2026/08/laurentia-kartika-kavriani-thumb.jpg"],
  ["events/icon-bali-2.jpg", "2026/02/Vitruvian-X-Icon-Bali-2026-1.jpg"],
];

// Logo sources stay in .assets-raw; only their web-ready crops are written to /public.
const LOGO_FULL = "2024/08/VITRUVIAN-1.png";
const PARTNERSHIP = "2026/08/LOGO-VITRUVIAN-5.png";
const FAVICON = "2024/08/Favicon-2.png";


async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function download(src) {
  const local = path.join(RAW, src);
  if (await exists(local)) return local;
  const res = await fetch(ORIGIN + src);
  if (!res.ok) throw new Error(`${res.status} ${src}`);
  await mkdir(path.dirname(local), { recursive: true });
  await writeFile(local, Buffer.from(await res.arrayBuffer()));
  return local;
}

async function out(rel) {
  const p = path.join(OUT, rel);
  await mkdir(path.dirname(p), { recursive: true });
  return p;
}

/** Re-colours the brown/grey parts of the emblem to cream, keeping the orange leaf. */
async function lightEmblem(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const [r, b] = [data[i], data[i + 2]];
    const saturated = r - b > 90 && r > 180; // orange leaf
    if (!saturated) {
      data[i] = 249;
      data[i + 1] = 245;
      data[i + 2] = 242;
    }
  }
  return sharp(data, { raw: info }).png();
}

const failed = [];

for (const [rel, src] of PHOTOS) {
  try {
    const raw = await download(src);
    // 1920px covers every layout at 2x; next/image derives the smaller sizes.
    await sharp(raw)
      .rotate()
      .resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 78, mozjpeg: true, progressive: true })
      .toFile(await out(rel));
    console.log("ok   ", rel);
  } catch (e) {
    failed.push(rel);
    console.warn("skip ", rel, e.message);
  }
}

// Social share image, 1200×630.
await sharp(await download("2024/12/DSC00554-scaled-1.jpeg"))
  .rotate()
  .resize({ width: 1200, height: 630, fit: "cover" })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(await out("og.jpg"));

// Emblem: crop the mark (without its drop shadow) out of the full logo.
const full = await download(LOGO_FULL);
const emblem = await sharp(full).extract({ left: 0, top: 0, width: 2481, height: 1390 }).png().toBuffer();
const trimmed = await sharp(emblem).trim().png().toBuffer();
await sharp(trimmed).resize({ height: 256 }).png().toFile(await out("brand/emblem.png"));
await (await lightEmblem(await sharp(trimmed).resize({ height: 256 }).png().toBuffer())).toFile(await out("brand/emblem-light.png"));

// STOTT PILATES® Academy partnership lockup (shown at most 352px wide). The tiny "IN PARTNERSHIP"
// line under the logos is cropped off; the site sets that caption as real text.
const lockup = await sharp(await download(PARTNERSHIP)).trim().png().toBuffer();
const { width: lw, height: lh } = await sharp(lockup).metadata();
const logos = await sharp(lockup).extract({ left: 0, top: 0, width: lw, height: Math.round(lh * 0.72) }).png().toBuffer();
await sharp(logos)
  .trim()
  .resize({ width: 704 })
  .png({ compressionLevel: 9, palette: true })
  .toFile(await out("brand/partnership-logos.png"));

// Favicons from the round mint emblem.
const fav = await download(FAVICON);
await sharp(fav).resize(32).png().toFile(path.resolve("app/icon.png"));
await sharp(fav).resize(180).png().toFile(path.resolve("app/apple-icon.png"));

console.log(failed.length ? `\nMissing: ${failed.join(", ")}` : "\nAll assets ready.");
