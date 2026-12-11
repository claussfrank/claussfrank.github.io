"use client";

import { usePathname } from "next/navigation";
import { otherLangPath } from "@/content/site";
import type { Lang } from "@/content/types";
import { t } from "@/content/ui";

/**
 * Enlace a la misma página en el otro idioma (/remesas ↔ /en/remesas), conservando el ancla.
 * Recuerda la elección (localStorage "cf-lang", la misma clave del sitio anterior) para que
 * la Home no vuelva a sugerir el otro idioma.
 */
export default function LangSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const target = otherLangPath(pathname);
  const ui = t(lang);

  return (
    <a
      href={target.href}
      hrefLang={target.lang}
      lang={target.lang}
      onClick={(e) => {
        try {
          localStorage.setItem("cf-lang", target.lang);
          sessionStorage.removeItem("cf-autolang");
        } catch {}
        // Mismo punto de la página en el otro idioma (las anclas son iguales)
        if (window.location.hash) e.currentTarget.href = target.href + window.location.hash;
      }}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line px-3 text-xs font-semibold tracking-[0.1em] text-ink transition-colors hover:border-accent hover:text-accent"
    >
      <span aria-hidden="true">{target.lang.toUpperCase()}</span>
      <span className="sr-only">{ui.lang.switchTo}</span>
    </a>
  );
}
