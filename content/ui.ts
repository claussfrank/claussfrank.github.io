// Textos fijos de la interfaz (menú, etiquetas, botones), en los dos idiomas.
// El contenido de cada página vive en content/es y content/en; aquí solo lo que
// se repite en todas las páginas.
// EN: alineado con claude/aboutMe_EN.md; lo que no viene ahí, pendiente de aprobación de Claudia.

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
      facts: "Ficha rápida",
      tags: "Etiquetas",
      more: "Otros proyectos",
      prev: "Anterior",
      next: "Siguiente",
      ctaTitle: "¿Te gustó lo que viste",
      cta: "Escríbeme",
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
      facts: "Quick facts",
      tags: "Tags",
      more: "More projects",
      prev: "Previous",
      next: "Next",
      ctaTitle: "Liked what you saw",
      cta: "Email me",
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
  },
} satisfies Record<Lang, unknown>;

export type UI = (typeof ui)["es"];

export const t = (lang: Lang): UI => ui[lang];
