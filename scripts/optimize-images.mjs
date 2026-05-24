/**
 * Genera miniaturas ligeras para listas y versiones medianas para detalle.
 * Uso: node scripts/optimize-images.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.join(__dirname, '../src/assets/images');
const thumbsDir = path.join(imagesDir, 'thumbs');
const detailDir = path.join(imagesDir, 'detail');

const PRODUCT_FILES = [
  'matcha',
  'berry',
  'vanilla',
  'chocolate',
  'avocado',
  'coconut',
  'mango',
  'peanut',
  'pistachio',
  'blue',
  'almond',
  'strawberry',
];

fs.mkdirSync(thumbsDir, { recursive: true });
fs.mkdirSync(detailDir, { recursive: true });

async function optimizeOne(name) {
  const input = path.join(imagesDir, `${name}.jpg`);
  if (!fs.existsSync(input)) {
    console.warn(`⚠ Omitido (no existe): ${name}.jpg`);
    return;
  }

  const thumbOut = path.join(thumbsDir, `${name}.jpg`);
  const detailOut = path.join(detailDir, `${name}.jpg`);

  await sharp(input)
    .rotate()
    .resize({ width: 320, withoutEnlargement: true })
    .jpeg({ quality: 72, mozjpeg: true })
    .toFile(thumbOut);

  await sharp(input)
    .rotate()
    .resize({ width: 720, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(detailOut);

  const before = fs.statSync(input).size;
  const thumb = fs.statSync(thumbOut).size;
  const detail = fs.statSync(detailOut).size;
  console.log(
    `✓ ${name}: ${(before / 1024).toFixed(0)}KB → thumb ${(thumb / 1024).toFixed(0)}KB, detail ${(detail / 1024).toFixed(0)}KB`,
  );
}

async function optimizeHero() {
  const heroInput = path.join(imagesDir, 'hero.jpg');
  const source = fs.existsSync(heroInput)
    ? heroInput
    : path.join(imagesDir, 'matcha.jpg');
  const heroOut = path.join(imagesDir, 'hero-opt.jpg');

  await sharp(source)
    .rotate()
    .resize({ width: 900, withoutEnlargement: true })
    .jpeg({ quality: 75, mozjpeg: true })
    .toFile(heroOut);

  console.log(`✓ hero-opt: ${(fs.statSync(heroOut).size / 1024).toFixed(0)}KB`);
}

console.log('Optimizando imágenes...\n');
for (const name of PRODUCT_FILES) {
  await optimizeOne(name);
}
await optimizeHero();
console.log('\nListo. Usa thumbs/ en cards y detail/ en pantalla de producto.');
