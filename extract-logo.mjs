/**
 * Extract ONLY the golden calligraphy oval from the top portion of the logo.
 * - Crops to top 58% of image (calligraphy only, skip text rows below)
 * - Keeps pixels in gold hue range (20-55°) with enough saturation
 * - Maps all kept pixels to the brand gold palette (#8C6824 → #DFC17D)
 * - Everything else → transparent
 * - Trims empty edges for a tight result
 */

import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('./public/images/logo.png', import.meta.url));
const dst = fileURLToPath(new URL('./public/images/logo-gold.png', import.meta.url));

const image = sharp(src);
const meta = await image.metadata();

// Crop to top 58% — this contains the calligraphy oval only
const cropHeight = Math.floor(meta.height * 0.58);

const { data, info } = await sharp(src)
  .extract({ left: 0, top: 0, width: meta.width, height: cropHeight })
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height } = info;
const out = Buffer.alloc(data.length);

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];

  // RGB → HSV
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  if (delta > 0) {
    if (max === rn)      h = 60 * (((gn - bn) / delta) % 6);
    else if (max === gn) h = 60 * ((bn - rn) / delta + 2);
    else                 h = 60 * ((rn - gn) / delta + 4);
  }
  if (h < 0) h += 360;

  const s = max === 0 ? 0 : delta / max;
  const v = max;

  // Gold: hue 20-55°, saturation ≥ 0.12, value ≥ 0.30
  const isGold = h >= 20 && h <= 55 && s >= 0.12 && v >= 0.30;

  if (isGold) {
    // Remap value to brand gold gradient: dark bronze → light gold
    const t = Math.min(1, Math.max(0, (v - 0.30) / 0.70));
    out[i]     = Math.round(0x8C + t * (0xDF - 0x8C)); // R: 140→223
    out[i + 1] = Math.round(0x68 + t * (0xC1 - 0x68)); // G: 104→193
    out[i + 2] = Math.round(0x24 + t * (0x7D - 0x24)); // B:  36→125
    out[i + 3] = 255;
  } else {
    out[i] = out[i+1] = out[i+2] = out[i+3] = 0;
  }
}

await sharp(out, { raw: { width, height, channels: 4 } })
  .png()
  .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 })
  .toFile(dst);

console.log(`✅ Done → ${dst}`);
