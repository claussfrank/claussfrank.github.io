// Prepara y mide las imágenes una vez (ver scripts/imagenes.mjs).
// Uso: npm run medidas   (también corre antes de `npm run build`; `npm run dev` lo hace solo y en vivo)

import { prepara } from "./imagenes.mjs";

const { count } = await prepara();
console.log(`✓ ${count} imágenes medidas → content/image-sizes.json`);
