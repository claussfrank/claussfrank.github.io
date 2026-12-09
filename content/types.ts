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

export type CaseStudy = {
  slug: CaseSlug;
  title: string;
  eyebrow: string;
  description: string; // <meta name="description">
  cardRole: string; // rol mostrado en la tarjeta de la Home (de la ficha rápida)
  tags: { label: string; sage?: boolean }[]; // etiquetas provisionales
  facts: { label: string; value: string }[];
  cover: Media;
  // Imagen de la tarjeta en el Home (con efecto cristal al hacer hover).
  // Solo se llena cuando el archivo ya existe en public/; si falta, se muestra
  // el recuadro "Imagen pendiente" con las medidas.
  card?: { image: string };
  sections: Section[];
};

export type SkillIcon = "boots" | "map" | "lamp" | "rope" | "compass";

export type HomeContent = {
  hero: { name: string; roles: string[] };
  about: {
    title: string;
    /** Debe contener la palabra "Clau": se le dibuja un óvalo encima */
    lead: string;
    expedition: string;
    // El último párrafo enlaza closingLink → #proyectos
    closingBefore: string;
    closingLink: string;
    closingAfter: string;
    portraitAlt: string;
  };
  projects: { title: string; intro: string };
  skills: {
    title: string;
    intro: string;
    items: { icon: SkillIcon; tool: string; title: string; text: string }[];
  };
  /** title va sin el "?" final: el signo se dibuja en ciruela */
  closing: { title: string; text: string; primary: string; secondary: string };
};
