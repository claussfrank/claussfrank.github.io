// Tipos compartidos por el contenido en español (content/es) y en inglés (content/en).
// Los dos idiomas usan exactamente los mismos tipos: si a uno le falta algo, no compila.

export type Lang = "es" | "en";

export type CaseSlug = "remesas" | "autocobro" | "buen-fin" | "tienda-novartis";

// Orden de las tarjetas del Home y de la navegación "Otros proyectos" (circular)
export const caseOrder: CaseSlug[] = ["remesas", "autocobro", "tienda-novartis", "buen-fin"];

export type Media = {
  label: string; // etiqueta visible "Imagen pendiente: …"
  src: string; // ruta esperada cuando exista la imagen
  alt: string; // texto alternativo ya redactado
  ratio?: string; // aspect-ratio CSS, p. ej. "16 / 9"
  optional?: boolean;
  size?: string; // medida de exportación que se muestra en el recuadro pendiente, p. ej. "1720 × 968 px"
  ready?: boolean; // true cuando la imagen ya está en public/ → se muestra en lugar del recuadro
  // Video en bucle que sustituye al recuadro pendiente (MP4 sin audio + primer cuadro como poster)
  video?: { src: string; poster: string };
};

export type Stat = { value: string; label: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "media"; items: Media[] }
  | { type: "stats"; caption?: string; items: Stat[] }
  | { type: "timeline"; items: { year: string; title: string; text: string }[] }
  | { type: "note"; text: string }
  // Cita destacada (p. ej. el brief original)
  | { type: "quote"; text: string; cite: string }
  // Lista con viñetas; admite **negritas** al inicio de cada punto
  | { type: "list"; items: string[] }
  // Comparativa por pantalla: problema (AS-IS), solución (TO-BE) y heurísticas aplicadas
  // Se muestra como carrusel: una diapositiva por pantalla con su imagen y el texto
  | { type: "screens"; label: string; items: { name: string; asIs: string; toBe: string; heuristics: string[]; media: Media }[] };

export type Section = { id: string; title: string; blocks: Block[] };

/** Lo común a todos los casos (lo usan el Home, las migas y "Otros proyectos") */
type CaseBase = {
  slug: CaseSlug;
  title: string;
  eyebrow: string;
  description: string; // <meta name="description">
  cardRole: string; // rol mostrado en la fila del Home (de la ficha rápida)
  evidence: string; // pill de evidencia en la fila del Home: una cifra o hecho real del caso
  facts: { label: string; value: string }[];
  cover: Media;
  // Imagen de la fila en el Home. Solo se llena cuando el archivo ya existe en public/.
  card?: { image: string };
};

/** Formato anterior (lista libre de bloques). Se retira caso por caso al migrar a "editorial". */
export type LegacyCase = CaseBase & {
  format?: "legacy";
  tags: { label: string; sage?: boolean }[]; // etiquetas provisionales
  sections: Section[];
};

/* ── Formato editorial (claude/HANDOFF_plantilla_casos.md) ───────────────
   Texto copiado completo de claude/<Caso>.md: se reparte en bloques, no se recorta.
   Texto entre **dobles asteriscos** se renderiza en <strong>. */

/** Pantalla del comparativo antes/después (pestañas).
 *  Dos capturas apiladas en código (antes arriba, después abajo), no una imagen combinada.
 *  toBe se divide en puntos numerados; los marcadores (x, y en % sobre la captura "después")
 *  llevan los mismos números. Los marcadores se agregan cuando existan las capturas. */
export type Screen = {
  name: string;
  asIs: string;
  toBeIntro?: string;
  toBe: string[];
  heuristics: string[];
  /** Una sola imagen 4:5 por pantalla con el antes y el después ya compuestos en diseño */
  image: Media;
};

/** Paso de "Cómo lo resolví": texto + su propia imagen, o el comparativo de pantallas */
export type Step = {
  title: string;
  intro?: string;
  blocks?: { label: string; text: string }[]; // "Qué hice", "Cómo lo validé"…
  pills?: string[]; // categorías cortas (rol, tipos de hallazgo)
  media?: Media;
  screens?: { label: string; items: Screen[] };
};

/** Bloques numerados (01, 02…) en el orden del caso; "decision" no lleva número */
export type CaseBlock =
  | { kind: "split"; id: string; title: string; paragraphs: string[]; callout?: { label: string; text: string } }
  | { kind: "numbered"; id: string; title: string; items: string[] }
  | { kind: "roles"; id: string; title: string; items: { label: string; text: string }[]; note?: string }
  | { kind: "steps"; id: string; title: string; steps: Step[] }
  | { kind: "decision"; label: string; items: { term: string; text: string }[] }
  | { kind: "result"; id: string; title: string; items: { title: string; text: string }[] }
  | { kind: "learned"; id: string; title: string; lead: string; paragraphs: string[] };

export type EditorialCase = CaseBase & {
  format: "editorial";
  /** Nombre corto para el folio de las secciones ("Remesas — 01 / 06") */
  shortName: string;
  /** Frase de negocio + fila de cifras (nunca mezclar alcance y resultados) */
  brief: { quote: { text: string; cite: string }; stats: { variant: "alcance" | "resultado"; items: Stat[] } };
  blocks: CaseBlock[];
};

export type CaseStudy = LegacyCase | EditorialCase;

export type SkillIcon = "boots" | "map" | "lamp" | "rope" | "compass";

export type HomeContent = {
  hero: {
    name: string;
    /** Frase de presentación (borrador, decisión de marca pendiente) */
    tagline: string;
    /** Botón "Ver proyectos" → #proyectos */
    cta: string;
    roles: string[];
  };
  about: {
    title: string;
    /** Primera frase (entrada destacada). Debe contener "Clau": va en ciruela como firma */
    lead: string;
    /** Segunda frase, en carbón */
    leadNext: string;
    /** Resto del texto, en gris piedra (un elemento por párrafo) */
    expedition: string[];
    // El último párrafo enlaza closingLink → #proyectos
    closingBefore: string;
    closingLink: string;
    closingAfter: string;
    portraitAlt: string;
  };
  projects: { title: string; intro: string };
  /** Tarjeta "Explorando IA aplicada" (proyecto personal, fuera de la lista de casos de cliente).
   *  link se agrega cuando exista la página del proyecto. */
  lab: { label: string; title: string; text: string; media: Media; link?: { label: string; href: string } };
  skills: {
    title: string;
    intro: string;
    items: { icon: SkillIcon; tool: string; title: string; text: string }[];
  };
  /** title va sin el "?" final: el signo se dibuja en ciruela */
  closing: { title: string; text: string; primary: string; secondary: string };
};
