import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontVars } from "@/app/fonts";
import { SITE_URL } from "@/content/site";
import type { Lang } from "@/content/types";
import { t } from "@/content/ui";
import Footer from "./Footer";
import Header from "./Header";
import LangNotice from "./LangNotice";
import RevealObserver from "./RevealObserver";

/** Metadatos base de cada idioma (cada página agrega los suyos con pageMeta) */
export function siteMetadata(lang: Lang): Metadata {
  const ui = t(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: ui.site.title, template: "%s · Claudia Franco" },
    description: ui.site.description,
  };
}

export const siteViewport: Viewport = { themeColor: "#F4EFE6" };

/**
 * Estructura común de las dos versiones (app/(es)/layout.tsx y app/(en)/layout.tsx):
 * cada idioma tiene su propio <html lang>, todo lo demás es igual.
 */
export default function SiteShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const ui = t(lang);
  return (
    <html
      lang={lang}
      // Al cambiar de página, Next.js desactiva un momento el scroll suave (globals.css)
      // para que la página nueva empiece arriba al instante y no "viaje" desde abajo
      data-scroll-behavior="smooth"
      className={fontVars}
      suppressHydrationWarning
    >
      {/* Es el <head> del layout raíz (App Router), no el de next/head */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Marca que JS está disponible: solo entonces se ocultan los elementos que aparecen al hacer scroll */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh overflow-x-clip">
        <a href="#main" className="skip-link">
          {ui.skip}
        </a>
        <Header lang={lang} />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer lang={lang} />
        <LangNotice lang={lang} />
        <RevealObserver />
      </body>
    </html>
  );
}
