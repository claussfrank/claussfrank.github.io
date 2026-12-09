// Metadatos (<head>) de cada página: title, description, canonical y hreflang es / en / x-default.
// Las URLs son las mismas que tenía el sitio anterior (/remesas.html, /en/remesas.html, /en/),
// así los links ya compartidos siguen funcionando.

import type { Metadata } from "next";
import { getCases } from "./site";
import type { CaseSlug, Lang } from "./types";
import { t } from "./ui";

function urls(slug?: CaseSlug) {
  return {
    es: slug ? `/${slug}.html` : "/",
    en: slug ? `/en/${slug}.html` : "/en/",
  };
}

export function pageMeta(lang: Lang, slug?: CaseSlug): Metadata {
  const u = urls(slug);
  const ui = t(lang);
  const data = slug ? getCases(lang)[slug] : undefined;
  const title = data?.title;
  const description = data?.description ?? ui.site.description;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: u[lang],
      languages: { es: u.es, en: u.en, "x-default": u.es },
    },
    openGraph: {
      type: "website",
      siteName: "Claudia Franco",
      locale: ui.site.locale,
      url: u[lang],
      ...(title ? { title } : {}),
      description,
    },
  };
}
