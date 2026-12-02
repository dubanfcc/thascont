/**
 * Genera las variantes del hero y la imagen social desde una sola foto.
 *
 * Uso:
 *   node scripts/hero.mjs pages/thascont/assets/ancizar-oficina.jpg
 *
 * Escribe en public/thascont/:
 *   hero-1312.webp, hero-960.webp, hero-640.webp   escritorio, 16:9 aprox
 *   hero-m-768.webp, hero-m-480.webp              movil, recorte 4:5
 *   og-thascont.jpg                               1200x630 para redes
 *
 * Asi cambiar de foto es una linea, no un rediseno: se vuelve a correr el
 * script y el componente sigue apuntando a los mismos nombres de archivo.
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { resolve, basename } from 'node:path';

const [, , src] = process.argv;

if (!src) {
  console.error('Falta la ruta de la imagen. Ej: node scripts/hero.mjs foto.jpg');
  process.exit(1);
}

const input = resolve(src);
const out = resolve('public/thascont');
await mkdir(out, { recursive: true });

const meta = await sharp(input).metadata();

const desktopWidths = [1312, 960, 640];
const mobileWidths = [768, 480];

const jobs = [];

for (const w of desktopWidths) {
  jobs.push(
    sharp(input)
      .resize({ width: w })
      .webp({ quality: 80 })
      .toFile(`${out}/hero-${w}.webp`)
  );
}

for (const w of mobileWidths) {
  const h = Math.round(w * (5 / 4));
  jobs.push(
    sharp(input)
      .resize({ width: w, height: h, fit: 'cover', position: sharp.strategy.entropy })
      .webp({ quality: 80 })
      .toFile(`${out}/hero-m-${w}.webp`)
  );
}

jobs.push(
  sharp(input)
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(`${out}/og-thascont.jpg`)
);

await Promise.all(jobs);

console.log(`Origen: ${basename(input)} ${meta.width}x${meta.height}`);
console.log(`Escritorio: ${desktopWidths.map((w) => `${w}w`).join(', ')}`);
console.log(`Movil: ${mobileWidths.map((w) => `${w}w`).join(', ')}`);
console.log('Listo en public/thascont/');
