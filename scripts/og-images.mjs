/**
 * Makes the 1200×630 share images (the preview shown on WhatsApp, LinkedIn, Facebook…).
 *
 * Each photo gets a hand-picked horizontal band so faces stay in the frame.
 * `top` is where the band starts, as a fraction of the photo's height (0 = top edge).
 * Run after adding or replacing a photo:  node scripts/og-images.mjs
 * Output goes to src/assets/og/<same name>.jpg, which Seo.astro picks up automatically.
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const PHOTOS = [
  { file: 'hero-family.jpg', top: 0.26 },
  { file: 'girl-mother.jpg', top: 0.1 },
  { file: 'dentist-boy.jpg', top: 0.1 },
  { file: 'grandpa-grandson.jpg', top: 0.0 },
];

const W = 1200;
const H = 630;

await mkdir('src/assets/og', { recursive: true });

for (const { file, top } of PHOTOS) {
  const src = `src/assets/photos/${file}`;
  const { width, height } = await sharp(src).metadata();
  // The widest band with the 1200:630 shape that fits in the photo.
  const bandW = Math.min(width, Math.round((height * W) / H));
  const bandH = Math.round((bandW * H) / W);
  const left = Math.round((width - bandW) / 2);
  const y = Math.min(Math.round(height * top), height - bandH);
  await sharp(src)
    .extract({ left, top: y, width: bandW, height: bandH })
    .resize(W, H)
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`src/assets/og/${file}`);
  console.log(`og/${file}  band ${bandW}×${bandH} from y=${y}`);
}
