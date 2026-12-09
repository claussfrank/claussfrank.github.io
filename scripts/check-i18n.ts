// Revisa que la versión en inglés tenga la misma estructura que la española.
// Uso: npm run check:i18n   (también corre solo antes de cada `npm run build`)
//
// Falla (y detiene el build) si en algún caso o en el Home cambia, entre ES y EN:
// las secciones y su orden, el tipo y orden de los bloques, el número de viñetas,
// las imágenes (ruta, proporción, medida, ready, video) o las cifras de los bloques de datos.
// Solo avisa (sin fallar) si una página en inglés todavía reutiliza el texto en español.

import { cases as en } from "../content/en/cases.ts";
import { home as homeEn } from "../content/en/home.ts";
import { cases as es } from "../content/es/cases.ts";
import { home as homeEs } from "../content/es/home.ts";
import type { Block, CaseSlug, CaseStudy, HomeContent, Media } from "../content/types.ts";

const errors: string[] = [];
const warnings: string[] = [];

const mediaKey = (m: Media) =>
  [m.src, m.ratio ?? "", m.size ?? "", m.ready ? "ready" : "", m.optional ? "opcional" : "", m.video?.src ?? ""].join(" | ");

/** "Huella" de un bloque: lo que debe ser igual en los dos idiomas (no el texto) */
function blockKey(b: Block): string {
  switch (b.type) {
    case "list":
      return `list(${b.items.length} viñetas)`;
    case "media":
      return `media[${b.items.map(mediaKey).join(" ; ")}]`;
    case "stats":
      return `stats[${b.items.map((s) => s.value).join(", ")}]`;
    case "timeline":
      return `timeline[${b.items.map((t) => t.year).join(", ")}]`;
    case "screens":
      return `screens[${b.items.map((s) => `${mediaKey(s.media)} · ${s.heuristics.length} heurísticas`).join(" ; ")}]`;
    default:
      return b.type;
  }
}

function compare(where: string, a: string[], b: string[]) {
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    if (a[i] !== b[i]) {
      errors.push(`${where} #${i + 1}\n    ES: ${a[i] ?? "(no existe)"}\n    EN: ${b[i] ?? "(no existe)"}`);
      return;
    }
  }
}

function checkCase(slug: CaseSlug, a: CaseStudy, b: CaseStudy) {
  if (a === b) {
    warnings.push(`/${slug}: el inglés todavía usa el texto en español (TODO-EN)`);
    return;
  }
  compare(`/${slug} · ficha rápida`, a.facts.map(() => "dato"), b.facts.map(() => "dato"));
  compare(`/${slug} · etiquetas`, a.tags.map((t) => String(!!t.sage)), b.tags.map((t) => String(!!t.sage)));
  compare(`/${slug} · portada`, [mediaKey(a.cover)], [mediaKey(b.cover)]);
  compare(`/${slug} · imagen de tarjeta`, [a.card?.image ?? "-"], [b.card?.image ?? "-"]);
  compare(`/${slug} · secciones`, a.sections.map((s) => s.id), b.sections.map((s) => s.id));
  a.sections.forEach((s, i) => {
    const t = b.sections[i];
    if (t && t.id === s.id) compare(`/${slug} · sección "${s.id}" · bloque`, s.blocks.map(blockKey), t.blocks.map(blockKey));
  });
}

function checkHome(a: HomeContent, b: HomeContent) {
  if (a === b) {
    warnings.push("/ (Home): el inglés todavía usa el texto en español (TODO-EN)");
    return;
  }
  compare("Home · subtítulos del hero", a.hero.roles.map(() => "rol"), b.hero.roles.map(() => "rol"));
  compare("Home · habilidades", a.skills.items.map((s) => s.icon), b.skills.items.map((s) => s.icon));
  if (!b.about.lead.includes("Clau")) errors.push('Home · about.lead en inglés debe incluir "Clau" (lleva el óvalo dibujado)');
}

checkHome(homeEs, homeEn);
for (const slug of Object.keys(es) as CaseSlug[]) checkCase(slug, es[slug], en[slug]);

for (const w of warnings) console.warn(`⚠︎  ${w}`);
if (errors.length) {
  console.error(`\n✗ ES y EN no están alineados (${errors.length}):\n`);
  for (const e of errors) console.error(`  • ${e}\n`);
  process.exit(1);
}
console.log(`✓ ES y EN alineados${warnings.length ? ` (${warnings.length} páginas aún sin traducir)` : ""}`);
