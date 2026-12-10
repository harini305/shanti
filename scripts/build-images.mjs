// Converts the chosen original assets (docs/source-audit/original-assets, untouched)
// into sized WebP copies in public/img, and writes src/data/images.json with dimensions.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'docs/source-audit/original-assets';
const OUT = 'public/img';
const LS = (n) => `2025_06_240225_Shantiboutiqueretreat_Bali_Photography_Lisa_Sven-${n}.jpg`;

// [outName, sourceFile, maxWidth]
const single = [
  ['hero/sunrise', '2024_01_Sunrise-Shanti-Kitchen-Center.jpg', 1920],
  ['hero/shala', '2025_11_Yoga-Shala.jpg', 1920],
  ['hero/room', '2024_07_accommodation-01.jpg', 1920],
  ['hero/sunset', '2024_01_IMG-20240131-WA0023.jpg', 1920],
  ['shanti/shannon', '2025_01_IMG_7791-1.jpg', 900],
  ['shanti/shala-roof', '2026_01_IMG_7702.JPG.jpeg', 760],
  ['shanti/staff', '2024_01_Sustainability-staff03.jpg', 600],
  ['people/julia', '2025_11_Julia.jpg', 640],
  ['people/rini', '2024_01_05-Rini.jpg', 640],
  ['people/toekik', '2024_01_Master-Toekik-05.jpg', 640],
  ['immersions/three', LS('9772'), 800],
  ['immersions/five', LS('9694'), 900],
  ['immersions/seven', LS('9929'), 900],
  ['immersions/private', LS('9750'), 900],
  ['immersions/host', '2026_01_IMG_8222-how-your-own-retreat-at-shanti-boutique-retreat-01.jpg', 800],
  ['practices/walk', '2024_01_Morning-Walka.jpg', 1080],
  ['practices/yoga', '2025_11_Yoga-Shala.jpg', 1400],
  ['practices/healing', '2024_01_Master-Toekik-06.jpg', 772],
  ['practices/kitchen', '2023_08_sunshine.webp', 1400],
  ['practices/cacao', '2024_01_Cacao.jpg', 1080],
  ['practices/spa', '2024_01_DSC02217_EDIT.jpg', 1400],
  ['practices/tanahlot', '2024_01_Tanah-Lot.jpg', 1080],
  ['contact/sunset', '2024_01_Sunset.png', 900],
  ['schedule/desktop', '2025_11_Version-5-Nov-2025-Desktop.jpg', 1600],
  ['schedule/mobile', '2025_11_Version-5-Nov-2025-Mobile.jpg', 1080],
];

const galleries = {
  rooms: ['2024_07_accommodation-01.jpg', '2023_12_DSC09649.jpg', '2023_12_DSC09696.jpg', '2023_12_DSC09958.jpg', '2023_12_DSC09724-Edit.jpg', '2024_07_accommodation-03.jpg', '2023_12_DSC09670.jpg', '2023_12_DSC09851.jpg', '2023_12_DSC09863.jpg', '2024_07_accommodation-02.jpg'],
  nature: ['0216', '9684', '9823', '9924', '0047', '9917', '0022', '0025', '0046', '0122', '0029', '9840', '9880', '9927'].map(LS),
  kitchen: ['9633', '9657', '9667', '0062', '0070', '9659', '9653', '9662', '0066', '9606'].map(LS).concat(['2024_01_DSC02146.jpg']),
  pool: ['0118', '0101', '9554', '0105', '9555', '0076', '0083', '9533', '9532', '9550', '9560', '9562', '9577', '9589'].map(LS).concat(['2024_01_DSC02150.jpg']),
  wellbeing: ['9802', '9772', '9694', '9682', '9116', '0002', '0004', '9750', '9612', '9929'].map(LS),
  artworks: ['0037', '0041', '9634', '9619', '9607', '9601', '9617', '9628', '9623', '9614'].map(LS),
};

const manifest = {};
// Thumbnails only for the six gallery tiles shown per tab (keep in sync with stay.gallery[].order in content.js).
const TILES = { rooms: [1, 2, 4, 3, 8, 9], nature: [2, 1, 5, 4, 10, 12], kitchen: [1, 3, 4, 10, 6, 7], pool: [1, 2, 4, 6, 3, 15], wellbeing: [6, 1, 3, 10, 2, 7], artworks: [1, 2, 3, 9, 7, 6] };

async function convert(name, file, width, quality = 72) {
  const out = path.join(OUT, name + '.webp');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const img = sharp(path.join(SRC, file)).rotate();
  const info = await img.resize({ width, withoutEnlargement: true }).webp({ quality, effort: 6 }).toFile(out);
  manifest[name] = { src: '/img/' + name + '.webp', w: info.width, h: info.height };
}

for (const [name, file, w] of single) {
  await convert(name, file, w);
  // phone-sized hero variant, served through srcset
  if (name.startsWith('hero/')) await convert(name + '-m', file, 960, 70);
}
for (const [g, files] of Object.entries(galleries)) {
  let i = 0;
  for (const f of files) {
    i += 1;
    await convert(`gallery/${g}-${i}`, f, 1400);
    if (TILES[g].includes(i)) await convert(`gallery/${g}-${i}-t`, f, 640, 70);
  }
}
fs.copyFileSync(path.join(SRC, '2023_06_shanti-logo02.png'), path.join(OUT, 'shanti-logo.png'));
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/images.json', JSON.stringify(manifest, null, 1));
console.log('images:', Object.keys(manifest).length);
