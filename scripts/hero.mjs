/**
 * Genera las variantes del hero y la imagen social desde una sola foto.
 *
 * Uso:
 *   node scripts/hero.mjs pages/thascont/assets/hero-contador.jpg
 *   node scripts/hero.mjs <ruta> --focus=0.65
 *
 * `--focus` es la posicion horizontal (0 a 1) del sujeto en la foto: el
 * recorte movil se centra ahi. Por defecto 0.5.
 *
 * Los archivos llevan un hash del contenido en el nombre, y el componente
 * lee pages/thascont/hero-manifest.json. Asi, al cambiar de foto, cambian
 * las URLs y ninguna cache vieja puede servir la imagen anterior.
 */
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile, readdir, unlink } from 'node:fs/promises';
import { resolve, basename } from 'node:path';

const [, , src, ...flags] = process.argv;

if (!src) {
  console.error('Falta la ruta de la imagen. Ej: node scripts/hero.mjs foto.jpg');
  process.exit(1);
}

const focusFlag = flags.find((f) => f.startsWith('--focus='));
const focus = focusFlag ? Number(focusFlag.replace('--focus=', '')) : 0.5;

const input = resolve(src);
const out = resolve('public/thascont');
const manifestPath = resolve('pages/thascont/hero-manifest.json');
await mkdir(out, { recursive: true });

const meta = await sharp(input).metadata();
const hash = createHash('sha1').update(await readFile(input)).digest('hex').slice(0, 8);

const desktopWidths = [1312, 960, 640];
const mobileWidths = [768, 480];

const jobs = [];
const desktop = [];
const mobile = [];

for (const w of desktopWidths) {
  const name = `hero-${hash}-${w}.webp`;
  desktop.push({ src: `/thascont/${name}`, w });
  jobs.push(
    sharp(input).resize({ width: w }).webp({ quality: 80 }).toFile(`${out}/${name}`)
  );
}

const cropH = meta.height;
const cropW = Math.min(meta.width, Math.round(cropH * (4 / 5)));
const left = Math.min(
  Math.max(Math.round(meta.width * focus - cropW / 2), 0),
  meta.width - cropW
);

for (const w of mobileWidths) {
  const name = `hero-m-${hash}-${w}.webp`;
  mobile.push({ src: `/thascont/${name}`, w });
  jobs.push(
    sharp(input)
      .extract({ left, top: 0, width: cropW, height: cropH })
      .resize({ width: w })
      .webp({ quality: 80 })
      .toFile(`${out}/${name}`)
  );
}

// La imagen social conserva nombre fijo; su cache se controla en vercel.json.
jobs.push(
  sharp(input)
    .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(`${out}/og-thascont.jpg`)
);

await Promise.all(jobs);

const ratio = meta.width / meta.height;

await writeFile(
  manifestPath,
  `${JSON.stringify(
    {
      desktop,
      mobile,
      width: 1312,
      height: Math.round(1312 / ratio),
    },
    null,
    2
  )}\n`
);

// Limpia las variantes de fotos anteriores para no acumular basura.
const keep = new Set([...desktop, ...mobile].map((item) => item.src.split('/').pop()));
for (const file of await readdir(out)) {
  if (/^hero(-m)?-[0-9a-f]{8}-\d+\.webp$/.test(file) && !keep.has(file)) {
    await unlink(`${out}/${file}`);
  }
}

console.log(`Origen: ${basename(input)} ${meta.width}x${meta.height} (hash ${hash})`);
console.log(`Escritorio: ${desktopWidths.map((w) => `${w}w`).join(', ')}`);
console.log(`Movil: ${mobileWidths.map((w) => `${w}w`).join(', ')}`);
console.log(`Manifiesto: pages/thascont/hero-manifest.json`);
