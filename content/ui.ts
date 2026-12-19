// Textos fijos de la interfaz (menú, etiquetas, botones), en los dos idiomas.
// El contenido de cada página vive en content/es y content/en; aquí solo lo que
// se repite en todas las páginas.
// EN: alineado con claude/aboutMe_EN.md; lo que no viene ahí lo redactó Claude
// (textos de la plantilla de casos revisados por encargo de Claudia, 2026-12-10).

import type { Lang } from "./types";

const ui = {
  es: {
    site: {
      title: "Claudia Franco · Diseñadora UX / UI",
      description:
        "Portafolio de Claudia Franco, diseñadora UX / UI, web y gráfica: casos de estudio de OXXO, Best Buy México y Novartis.",
      locale: "es_MX",
    },
    skip: "Saltar al contenido",
    nav: {
      label: "Principal",
      labelMobile: "Principal (móvil)",
      open: "Abrir menú",
      close: "Cerrar menú",
      items: { acercaDeMi: "Acerca de mí", proyectos: "Proyectos", habilidades: "Habilidades", cierre: "Contacto" },
    },
    lang: {
      label: "Idioma",
      // Enlace al otro idioma: se escribe en ese idioma
      switchTo: "View in English",
      notice: "Te mostramos español según tu navegador.",
      noticeLink: "View in English",
      dismiss: "Cerrar aviso",
    },
    footer: { email: "Correo", external: "(sitio externo)" },
    caseStudy: {
      breadcrumb: "Migas de pan",
      home: "Inicio",
      projects: "Proyectos",
      more: "Otros proyectos",
      prev: "Anterior",
      next: "Siguiente",
      ctaTitle: "¿Armamos la próxima",
      cta: "Escríbeme",
      caseWord: "Caso",
      personal: "Proyecto personal",
      lab: "IA aplicada",
      scope: "Alcance del trabajo",
      measured: "Resultados medidos",
    },
    zoom: {
      open: "Ampliar",
      beforeAfter: "antes y después",
      dialog: "Imagen ampliada",
      close: "Cerrar imagen ampliada",
      hint: "Clic en la imagen para acercar o alejar",
    },
    screens: {
      problem: "Problema (AS-IS)",
      solution: "Solución (TO-BE)",
      heuristics: "Heurística aplicada",
      carousel: "carrusel",
      slide: "diapositiva",
      slideWord: "Pantalla",
      of: "de",
      prevLabel: "Pantalla anterior",
      nextLabel: "Pantalla siguiente",
    },
    media: { pending: "Imagen pendiente", optional: "(opcional)", pause: "Pausar video", play: "Reproducir video" },
    card: { view: "Ver caso", role: "Rol: " },
    hero: { index: "Portafolio UX/UI", year: "2026" },
    skills: { prev: "Habilidad anterior", next: "Habilidad siguiente" },
  },
  en: {
    site: {
      title: "Claudia Franco · UX / UI Designer",
      description:
        "Portfolio of Claudia Franco, UX / UI, web and graphic designer: case studies for OXXO, Best Buy Mexico and Novartis.",
      locale: "en_US",
    },
    skip: "Skip to content",
    nav: {
      label: "Main",
      labelMobile: "Main (mobile)",
      open: "Open menu",
      close: "Close menu",
      items: { acercaDeMi: "About me", proyectos: "Projects", habilidades: "Soft skills", cierre: "Contact" },
    },
    lang: {
      label: "Language",
      switchTo: "Ver en español",
      notice: "Showing English based on your browser.",
      noticeLink: "Ver en español",
      dismiss: "Dismiss notice",
    },
    footer: { email: "Email", external: "(external site)" },
    caseStudy: {
      breadcrumb: "Breadcrumb",
      home: "Home",
      projects: "Projects",
      more: "More projects",
      prev: "Previous",
      next: "Next",
      ctaTitle: "Shall we plan the next one",
      cta: "Email me",
      caseWord: "Case",
      personal: "Personal project",
      lab: "Applied AI",
      scope: "Scope of work",
      measured: "Measured results",
    },
    zoom: {
      open: "Enlarge",
      beforeAfter: "before and after",
      dialog: "Enlarged image",
      close: "Close enlarged image",
      hint: "Click the image to zoom in or out",
    },
    screens: {
      problem: "Problem (AS-IS)",
      solution: "Solution (TO-BE)",
      heuristics: "Heuristics applied",
      carousel: "carousel",
      slide: "slide",
      slideWord: "Screen",
      of: "of",
      prevLabel: "Previous screen",
      nextLabel: "Next screen",
    },
    media: { pending: "Image pending", optional: "(optional)", pause: "Pause video", play: "Play video" },
    card: { view: "View case", role: "Role: " },
    hero: { index: "UX/UI Portfolio", year: "2026" },
    skills: { prev: "Previous skill", next: "Next skill" },
  },
} satisfies Record<Lang, unknown>;

export type UI = (typeof ui)["es"];

export const t = (lang: Lang): UI => ui[lang];
