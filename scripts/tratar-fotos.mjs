// Tratamiento de fotos de contexto (especificación v2 §8): cálido y sutil.
// blancos → #F4EFE6, negros → #222423, saturación −10 %. Sin filtros fríos.
//
// Uso: npm run fotos
// Lee los ORIGINALES de img-src/fotos/** y escribe el resultado en public/img/fotos/**
// (misma ruta). Así el tratamiento nunca se aplica dos veces sobre la misma imagen.
// Solo fotos: las capturas de pantalla (public/img/pantallas/) van sin tratamiento.

import { mkdir, readdir } from "node:fs/promises";
import { dirname, extname, join, relative } from "node:path";
import sharp from "sharp";

const SRC = "img-src/fotos";
const OUT = "public/img/fotos";
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (EXT.has(extname(entry.name).toLowerCase())) yield p;
  }
}

let n = 0;
for await (const input of walk(SRC)) {
  const output = join(OUT, relative(SRC, input));
  await mkdir(dirname(output), { recursive: true });
  const img = sharp(input)
    .rotate() // respeta la orientación EXIF
    .modulate({ saturation: 0.9 })
    // Por canal (R, G, B): negro 0 → 34,36,35 (#222423) y blanco 255 → 244,239,230 (#F4EFE6)
    .linear([0.824, 0.796, 0.765], [34, 36, 35]);
  const ext = extname(output).toLowerCase();
  if (ext === ".png") await img.png().toFile(output);
  else if (ext === ".webp") await img.webp({ quality: 82 }).toFile(output);
  else await img.jpeg({ quality: 85, mozjpeg: true }).toFile(output);
  console.log(`✓ ${output}`);
  n++;
}
console.log(n ? `${n} foto(s) tratadas.` : `No hay fotos en ${SRC}/.`);
