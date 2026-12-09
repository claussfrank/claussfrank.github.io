import type { Metadata } from "next";
import Link from "next/link";
import { fontVars } from "./fonts";
import "./globals.css";

// 404 bilingüe. Con dos layouts raíz (español e inglés) Next.js usa este archivo
// para cualquier URL que no exista; por eso trae su propio <html>, estilos y fuentes.
export const metadata: Metadata = {
  title: "404 · Claudia Franco",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={fontVars}>
      <body className="min-h-dvh overflow-x-clip">
        <main className="mx-auto flex min-h-[90svh] max-w-[1240px] flex-col justify-center gap-6 px-4 pt-24 sm:px-6 lg:px-10">
          <p className="eyebrow">Error 404</p>
          <h1 className="display h1-case max-w-[16ch]">
            Este sendero no lleva a ningún lado<span className="dot">.</span>
          </h1>
          <p lang="en" className="text-ink-2">
            This trail doesn’t lead anywhere.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/" className="btn btn-primary">
              Volver al inicio
            </Link>
            <Link href="/en" lang="en" hrefLang="en" className="btn btn-secondary">
              Go to the English site
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
