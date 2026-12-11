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
import type { Block, CaseBlock, CaseSlug, CaseStudy, EditorialCase, HomeContent, LegacyCase, Media } from "../content/types.ts";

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

/** "Huella" de un bloque editorial: tipo, ancla, número de elementos, imágenes y cifras */
function editorialKey(b: CaseBlock): string {
  switch (b.kind) {
    case "split":
      return `split#${b.id}(${b.paragraphs.length} párrafos${b.callout ? " + recuadro" : ""})`;
    case "numbered":
      return `numbered#${b.id}(${b.items.length})`;
    case "roles":
      return `roles#${b.id}(${b.items.length}${b.note ? " + nota" : ""})`;
    case "decision":
      return `decision(${b.items.length})`;
    case "result":
      return `result#${b.id}(${b.items.length})`;
    case "learned":
      return `learned#${b.id}(${b.paragraphs.length} párrafos)`;
    case "steps":
      return `steps#${b.id}[${b.steps
        .map((s) =>
          [
            `${s.blocks?.length ?? 0} bloques`,
            s.intro ? "intro" : "",
            s.pills ? `${s.pills.length} pills` : "",
            s.media ? mediaKey(s.media) : "",
            s.screens
              ? s.screens.items
                  .map((x) => `${mediaKey(x.image)} · ${x.toBe.length} puntos${x.toBeIntro ? " + intro" : ""} · ${x.heuristics.length} heurísticas`)
                  .join(" ; ")
              : "",
          ].join(" "),
        )
        .join(" | ")}]`;
  }
}

function checkEditorial(slug: CaseSlug, a: EditorialCase, b: EditorialCase) {
  compare(`/${slug} · cifras del brief`, [a.brief.stats.variant, ...a.brief.stats.items.map((s) => s.value)], [b.brief.stats.variant, ...b.brief.stats.items.map((s) => s.value)]);
  compare(`/${slug} · bloques`, a.blocks.map(editorialKey), b.blocks.map(editorialKey));
}

function checkCase(slug: CaseSlug, a: CaseStudy, b: CaseStudy) {
  if (a === b) {
    warnings.push(`/${slug}: el inglés todavía usa el texto en español (TODO-EN)`);
    return;
  }
  compare(`/${slug} · ficha rápida`, a.facts.map(() => "dato"), b.facts.map(() => "dato"));
  compare(`/${slug} · portada`, [mediaKey(a.cover)], [mediaKey(b.cover)]);
  compare(`/${slug} · imagen de tarjeta`, [a.card?.image ?? "-"], [b.card?.image ?? "-"]);
  compare(`/${slug} · formato`, [a.format ?? "legacy"], [b.format ?? "legacy"]);
  if (a.format === "editorial" || b.format === "editorial") {
    if (a.format === "editorial" && b.format === "editorial") checkEditorial(slug, a, b);
    return;
  }
  checkLegacy(slug, a, b);
}

function checkLegacy(slug: CaseSlug, a: LegacyCase, b: LegacyCase) {
  compare(`/${slug} · etiquetas`, a.tags.map((t) => String(!!t.sage)), b.tags.map((t) => String(!!t.sage)));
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
  compare("Home · párrafos de Acerca de mí", a.about.expedition.map(() => "p"), b.about.expedition.map(() => "p"));
  compare("Home · tarjeta de IA", [mediaKey(a.lab.media), a.lab.link ? "con enlace" : "sin enlace"], [mediaKey(b.lab.media), b.lab.link ? "con enlace" : "sin enlace"]);
  if (!b.about.lead.includes("Clau")) errors.push('Home · about.lead en inglés debe incluir "Clau" (va en ciruela como firma)');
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
