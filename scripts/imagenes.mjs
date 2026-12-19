// Prepara las imágenes de public/img/** para que el sitio las muestre solas, sin tocar el contenido:
//   1. Quita espacios sobrantes al inicio o al final del nombre ("foto .webp " → "foto.webp").
//   2. Convierte a .webp los PNG/JPG que dejes en public/img/pantallas/<caso>/ (el original se
//      guarda en img-src/pantallas/<caso>/). No toca public/img/fotos (eso es `npm run fotos`)
//      ni los archivos que el contenido pide tal cual (p. ej. el poster cover.jpg del video).
//   3. Anota ancho y alto real de cada imagen en content/image-sizes.json. Una imagen que aparece
//      ahí se considera lista: el recuadro "Imagen pendiente" se cambia por la imagen.
//   4. Avisa si un archivo no coincide con ningún nombre esperado (y sugiere el más parecido).
//   5. Videos: por cada <nombre>.mp4 genera su poster <nombre>.webp (un cuadro del video, con
//      Quick Look de macOS) si no hay uno propio (.webp o .jpg), y lo anota con las medidas del
//      poster. Así la portada muestra el video en cuanto existe public/img/pantallas/<caso>/cover.mp4.

import { access, mkdtemp, readdir, readFile, rename, mkdir, rm, writeFile, unlink } from "node:fs/promises";
import { execFile } from "node:child_process";
import { tmpdir } from "node:os";
import { promisify } from "node:util";
import { basename, dirname, extname, join, relative, sep } from "node:path";
import sharp from "sharp";

const ROOT = "public";
const DIR = "public/img";
const PANTALLAS = "public/img/pantallas";
const ORIGINALES = "img-src/pantallas";
const OUT = "content/image-sizes.json";
const CONTENT = ["content/es/cases.ts", "content/es/home.ts", "content/en/cases.ts", "content/en/home.ts"];
const IMG = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);
const CONVERT = new Set([".png", ".jpg", ".jpeg"]);

const exists = (p) => access(p).then(() => true, () => false);

/** Poster del video con Quick Look (macOS). En otros sistemas no hace nada: se puede poner un .jpg propio. */
async function makePoster(video, poster) {
  if (process.platform !== "darwin") return false;
  const dir = await mkdtemp(join(tmpdir(), "poster-"));
  try {
    await promisify(execFile)("qlmanage", ["-t", "-s", "1920", "-o", dir, video]);
    await sharp(join(dir, basename(video) + ".png")).webp({ quality: 85 }).toFile(poster);
    return true;
  } catch {
    return false;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

/** Poster de un video: <nombre>.webp o, si no, <nombre>.jpg */
const posterOf = async (video) => {
  const base = video.slice(0, -extname(video).length);
  return (await exists(base + ".webp")) ? base + ".webp" : base + ".jpg";
};

const url = (file) => "/" + relative(ROOT, file).split(sep).join("/");

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (!entry.name.startsWith(".")) yield p;
  }
}

/** Rutas de imagen que pide el contenido (ES y EN) */
async function expected() {
  const set = new Set();
  for (const f of CONTENT) {
    const text = await readFile(f, "utf8").catch(() => "");
    for (const m of text.matchAll(/"(\/img\/[^"]+)"/g)) set.add(m[1]);
  }
  return set;
}

function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

let lastJson = "";
const warned = new Set();

export async function prepara({ quiet = false } = {}) {
  const want = await expected();
  const log = (msg) => !quiet && console.log(msg);

  // 1 y 2: limpiar nombres y convertir PNG/JPG de pantallas
  for await (let file of walk(DIR)) {
    const name = basename(file);
    const ext = extname(name.trim());
    const clean = basename(name.trim(), ext).trim() + ext;
    if (clean !== name) {
      const to = join(dirname(file), clean);
      await rename(file, to);
      log(`✎ Nombre corregido (tenía espacios): "${name}" → ${clean}`);
      file = to;
    }
    const lower = extname(file).toLowerCase();
    const base = file.slice(0, -lower.length);
    // 5: poster de cada video (si no hay uno propio)
    if (lower === ".mp4" && !(await exists(base + ".webp")) && !(await exists(base + ".jpg"))) {
      if (await makePoster(file, base + ".webp")) log(`▶ Poster generado del video: ${url(base + ".webp")}`);
      continue;
    }
    // Un .jpg junto a un .mp4 del mismo nombre es su poster: se queda en JPG
    const isPoster = lower === ".jpg" && (await exists(base + ".mp4"));
    if (file.startsWith(PANTALLAS + sep) && CONVERT.has(lower) && !isPoster && !want.has(url(file))) {
      const webp = file.slice(0, -lower.length) + ".webp";
      try {
        await sharp(file).webp({ quality: 88 }).toFile(webp);
      } catch {
        continue; // el archivo aún se está copiando: se reintenta en el siguiente cambio
      }
      const dest = join(ORIGINALES, relative(PANTALLAS, file));
      await mkdir(dirname(dest), { recursive: true });
      await rename(file, dest).catch(async () => unlink(file));
      log(`⇢ Convertida a WebP: ${url(webp)} (original en ${dest})`);
    }
  }

  // 3: medir
  const sizes = {};
  for await (const file of walk(DIR)) {
    const ext = extname(file).toLowerCase();
    // Un video cuenta como listo si tiene poster; se anota con las medidas del poster
    const measured = ext === ".mp4" ? await posterOf(file) : file;
    if (!IMG.has(ext) && ext !== ".mp4") continue;
    try {
      const { width, height } = await sharp(measured).metadata();
      if (width && height) sizes[url(file)] = [width, height];
    } catch {
      /* archivo a medio copiar: se mide en el siguiente cambio */
    }
  }
  const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b)));
  const json = JSON.stringify(sorted, null, 2) + "\n";
  const before = lastJson || (await readFile(OUT, "utf8").catch(() => ""));
  if (json !== before) {
    await writeFile(OUT, json);
    const old = before ? Object.keys(JSON.parse(before)) : [];
    for (const src of Object.keys(sorted)) if (!old.includes(src) && lastJson) log(`✓ Imagen lista: ${src}`);
  }
  lastJson = json;

  // 4: avisar nombres que no coinciden con lo que pide el contenido
  const pending = [...want].filter((src) => !sorted[src]);
  for (const src of Object.keys(sorted)) {
    // cover.mp4 (y su poster cover.jpg) cuentan como la portada cover.webp que pide el contenido
    const noExt = src.replace(/\.[^.]+$/, "");
    const asMedia = [".webp", ".jpg", ".mp4"].some((e) => want.has(noExt + e));
    if (want.has(src) || (asMedia && /\.(mp4|jpg)$/.test(src)) || !src.startsWith("/img/pantallas/") || warned.has(src)) continue;
    warned.add(src);
    const folder = dirname(src);
    const near = pending
      .filter((p) => dirname(p) === folder)
      .map((p) => [p, distance(basename(src), basename(p))])
      .sort((a, b) => a[1] - b[1])[0];
    log(
      `⚠ ${src} no coincide con ningún nombre esperado` +
        (near && near[1] <= 12 ? `. ¿Quisiste decir ${basename(near[0])}?` : "."),
    );
  }

  return { count: Object.keys(sorted).length };
}
