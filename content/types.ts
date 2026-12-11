// Tipos compartidos por el contenido en español (content/es) y en inglés (content/en).
// Los dos idiomas usan exactamente los mismos tipos: si a uno le falta algo, no compila.

export type Lang = "es" | "en";

/** Casos de cliente: los que se numeran ("Caso 0N / 04") y aparecen en Proyectos del Home */
export type ClientSlug = "remesas" | "autocobro" | "buen-fin" | "tienda-novartis";
/** Todas las páginas de proyecto: los 4 casos + el proyecto personal (sección "Explorando IA aplicada") */
export type CaseSlug = ClientSlug | "cotizador-ia";

// Orden de las tarjetas del Home y de la navegación "Otros proyectos" (circular)
export const caseOrder: ClientSlug[] = ["remesas", "autocobro", "tienda-novartis", "buen-fin"];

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

/** Lo común a todos los casos (lo usan el Home, las migas y "Otros proyectos") */
type CaseBase = {
  slug: CaseSlug;
  title: string;
  eyebrow: string;
  description: string; // <meta name="description">
  cardRole: string; // rol mostrado en la fila del Home (de la ficha rápida)
  evidence: string; // pill de evidencia en la fila del Home: una cifra o hecho real del caso
  /** href: el dato es un enlace (p. ej. repositorio público; si es externo se anuncia como tal) */
  facts: { label: string; value: string; href?: string }[];
  cover: Media;
  // Imagen de la fila en el Home. Solo se llena cuando el archivo ya existe en public/.
  card?: { image: string };
};

/* ── Formato editorial (claude/HANDOFF_plantilla_casos.md) ───────────────
   Texto copiado completo de claude/<Caso>.md: se reparte en bloques, no se recorta.
   Texto entre **dobles asteriscos** se renderiza en <strong>. */

/** Pantalla del comparativo antes/después (pestañas): una imagen 4:5 compuesta en diseño
 *  y la Solución (toBe) en viñetas. */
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
  /** Paso protagonista en tarjeta arena (Autocobro): imagen 16:9 → cifras → "Qué hice" / "Cómo lo validé" → imagen 16:9.
   *  El texto de contexto va en intro y las dos columnas en blocks. */
  feature?: { label?: string; stats?: Stat[]; media: [Media, Media] };
};

/** Bloques numerados (01, 02…) en el orden del caso; "decision" no lleva número */
export type CaseBlock =
  | {
      kind: "split";
      id: string;
      title: string;
      paragraphs: string[];
      callout?: { label: string; text: string };
      /** Dos columnas sin fondo debajo del texto ("Qué cambié en su lugar" / "Si lo volviera a hacer") */
      points?: { label: string; text: string }[];
    }
  | { kind: "numbered"; id: string; title: string; items: string[] }
  /** Mi rol: enunciado + pill por área (Remesas) o fila de pills + párrafos (Autocobro) */
  | { kind: "roles"; id: string; title: string; items?: { label: string; text: string }[]; tags?: string[]; paragraphs?: string[]; note?: string }
  | { kind: "steps"; id: string; title: string; intro?: string; steps: Step[] }
  | { kind: "decision"; label: string; items: { term: string; text: string }[] }
  /** note: aclaración debajo de los puntos (p. ej. "no se suman entre sí") */
  | { kind: "result"; id: string; title: string; stats?: Stat[]; items: { title: string; text: string }[]; note?: string }
  | { kind: "learned"; id: string; title: string; lead: string; paragraphs: string[] };

export type EditorialCase = CaseBase & {
  /** Nombre corto para el folio de las secciones ("Remesas — 01 / 06") */
  shortName: string;
  /** Frase de negocio + fila de cifras (nunca mezclar alcance y resultados) */
  /** Sin cite, la frase es de Claudia y va sin comillas */
  brief: { quote: { text: string; cite?: string }; stats: { variant: "alcance" | "resultado"; items: Stat[] } };
  blocks: CaseBlock[];
};

export type CaseStudy = EditorialCase;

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
