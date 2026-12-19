// Después de `next build`: copia out/en.html → out/en/index.html para que la URL
// anterior del sitio en inglés (/en/, la que ya está en el CV y LinkedIn) siga funcionando
// en GitHub Pages. Los casos ya salen como out/en/remesas.html, igual que antes.

import { copyFileSync, existsSync } from "node:fs";

if (existsSync("out/en.html")) {
  copyFileSync("out/en.html", "out/en/index.html");
  console.log("✓ out/en/index.html (URL /en/)");
}
