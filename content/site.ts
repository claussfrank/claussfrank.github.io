// Punto de entrada del contenido: elige el idioma y arma las rutas.

import { cases as casesEn } from "./en/cases";
import { home as homeEn } from "./en/home";
import { cases as casesEs } from "./es/cases";
import { home as homeEs } from "./es/home";
import { caseOrder, type CaseSlug, type ClientSlug, type Lang } from "./types";

export const SITE_URL = "https://claussfrank.github.io";

export const contact = {
  email: "clauss.frank@gmail.com",
  tel: "tel:+525545503063",
  github: "https://github.com/claussfrank",
  linkedin: "https://www.linkedin.com/in/clauss-frank/",
};

/** Correo con el asunto en el idioma de la página */
export const mailto = (lang: Lang) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(lang === "en" ? "Let's talk" : "Hablemos")}`;

export const getCases = (lang: Lang) => (lang === "en" ? casesEn : casesEs);
export const getHome = (lang: Lang) => (lang === "en" ? homeEn : homeEs);

export function neighbors(lang: Lang, slug: CaseSlug) {
  const cases = getCases(lang);
  const i = caseOrder.indexOf(slug as ClientSlug);
  const n = caseOrder.length;
  // Proyecto personal (fuera de la numeración): anterior = último caso, siguiente = primero
  if (i === -1) return { prev: cases[caseOrder[n - 1]], next: cases[caseOrder[0]] };
  return {
    prev: cases[caseOrder[(i - 1 + n) % n]],
    next: cases[caseOrder[(i + 1) % n]],
  };
}

/** Ruta interna en el idioma dado: path("en", "/remesas") → "/en/remesas"; path("en", "/") → "/en" */
export function path(lang: Lang, p: string) {
  if (lang === "es") return p;
  return p === "/" ? "/en" : `/en${p}`;
}

/** Misma página en el otro idioma: "/remesas" ↔ "/en/remesas", "/" ↔ "/en" */
export function otherLangPath(pathname: string) {
  const clean = pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
  if (clean === "/en") return { lang: "es" as const, href: "/" };
  if (clean.startsWith("/en/")) return { lang: "es" as const, href: clean.slice(3) };
  return { lang: "en" as const, href: clean === "/" ? "/en" : `/en${clean}` };
}
