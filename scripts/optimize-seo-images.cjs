// One-off image script for the SEO work. Run with: node scripts/optimize-seo-images.cjs
// 1. public/og-image.jpg: 1200x630 social-share card. The official full-colour
//    Filament logo on a white tile, centred on the site's navy (filament.blue),
//    with an orange accent bar. JPG because LinkedIn and WhatsApp don't
//    reliably support WebP. The tile stays inside a centred square, so it
//    survives square crops.
// 2. src/assets/images/optimized/CardImage.webp: digital-card header image.
const sharp = require('sharp');
const path = require('path');

const root = path.join(__dirname, '..');
const NAVY = '#0F1E36';
const ORANGE = '#F97316';
const W = 1200;
const H = 630;
const TILE_W = 560;
const TILE_H = 440;
const PAD = 44;

async function shareCard() {
  const logo = await sharp(path.join(root, 'src/assets/Filament-logo.png'))
    .trim()
    .resize(TILE_W - PAD * 2, TILE_H - PAD * 2, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png()
    .toBuffer();

  const tile = Buffer.from(
    `<svg width="${TILE_W}" height="${TILE_H}" xmlns="http://www.w3.org/2000/svg">` +
      `<rect width="${TILE_W}" height="${TILE_H}" rx="28" ry="28" fill="#FFFFFF"/></svg>`
  );
  const bar = Buffer.from(
    `<svg width="${W}" height="10" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="10" fill="${ORANGE}"/></svg>`
  );

  const tileLeft = Math.round((W - TILE_W) / 2);
  const tileTop = Math.round((H - TILE_H) / 2);

  await sharp({ create: { width: W, height: H, channels: 3, background: NAVY } })
    .composite([
      { input: tile, left: tileLeft, top: tileTop },
      { input: logo, left: tileLeft + PAD, top: tileTop + PAD },
      { input: bar, left: 0, top: H - 10 },
    ])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(root, 'public/og-image.jpg'));
  console.log('og-image.jpg written');
}

async function cardImage() {
  await sharp(path.join(root, 'src/assets/images/CardImage.png'))
    .webp({ quality: 80 })
    .toFile(path.join(root, 'src/assets/images/optimized/CardImage.webp'));
  console.log('CardImage.webp written');
}

Promise.all([shareCard(), cardImage()]).catch((e) => {
  console.error(e);
  process.exit(1);
});
