// `npm run dev`: arranca Next y vigila public/img/. Cada vez que guardas, cambias o borras
// una imagen, se prepara sola (nombre, WebP, medidas) y la página se actualiza sin reiniciar.

import { spawn } from "node:child_process";
import { watch } from "node:fs";
import { prepara } from "./imagenes.mjs";

let { count } = await prepara();
console.log(`✓ ${count} imágenes medidas · vigilando public/img/ (guarda una imagen y aparece en la página)`);

let timer;
let running = false;
let again = false;
async function run() {
  if (running) return void (again = true);
  running = true;
  try {
    await prepara();
  } catch (e) {
    console.error("⚠ No se pudo preparar una imagen:", e.message);
  }
  running = false;
  if (again) {
    again = false;
    run();
  }
}
watch("public/img", { recursive: true }, () => {
  clearTimeout(timer);
  timer = setTimeout(run, 700); // espera a que termine de copiarse el archivo
});

const next = spawn("next", ["dev", ...process.argv.slice(2)], { stdio: "inherit" });
next.on("exit", (code) => process.exit(code ?? 0));
