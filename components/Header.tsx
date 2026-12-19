"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { path } from "@/content/site";
import type { Lang } from "@/content/types";
import { t } from "@/content/ui";
import { Close, Menu } from "./Icons";
import LangSwitch from "./LangSwitch";

// Mismas anclas en español e inglés: el selector de idioma lleva al mismo punto
const ids = ["acercaDeMi", "proyectos", "habilidades", "cierre"] as const;

export default function Header({ lang }: { lang: Lang }) {
  const ui = t(lang);
  const nav = ids.map((id) => ({ id, label: ui.nav.items[id] }));
  const pathname = usePathname();
  const home = path(lang, "/");
  const isHome = pathname === home || pathname === `${home}/`;
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // El menú se cierra solo al cambiar de página: queda ligado a la ruta donde se abrió
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const setOpen = (v: boolean) => setOpenFor(v ? pathname : null);
  const [active, setActive] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Aparece al subir, se esconde al bajar (nunca mientras el menú está abierto)
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 120 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scrollspy en la Home
  useEffect(() => {
    if (!isHome) return;
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- nav solo cambia con el idioma (recarga completa)
  }, [isHome]);

  // Cerrar el menú con Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenFor(null);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const href = (id: string) => (isHome ? `#${id}` : `${home}#${id}`);
  const current = (id: string) => {
    if (isHome) return active === id ? ("true" as const) : undefined;
    return id === "proyectos" ? ("page" as const) : undefined;
  };

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-50 border-b ${
        scrolled || open ? "border-line bg-bg/92 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
      data-hidden={hidden && !open}
    >
      <div className="mx-auto flex h-18 max-w-[1240px] items-center gap-3 px-4 sm:px-6 lg:px-10">
        <Link
          href={isHome ? "#inicio" : home}
          className="display mr-auto flex min-h-11 items-center text-lg tracking-tight"
        >
          Claudia Franco<span className="dot" aria-hidden="true">.</span>
        </Link>

        <nav aria-label={ui.nav.label} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={href(n.id)}
                  aria-current={current(n.id)}
                  className="relative inline-flex min-h-11 items-center rounded-full px-4 text-[0.95rem] text-ink-2 transition-colors hover:text-ink aria-[current]:text-ink"
                >
                  {n.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-1.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-accent transition-opacity ${
                      current(n.id) ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <LangSwitch lang={lang} />

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-ink md:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">{open ? ui.nav.close : ui.nav.open}</span>
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      <nav
        id="menu-movil"
        aria-label={ui.nav.labelMobile}
        hidden={!open}
        className="border-t border-line px-4 pb-6 pt-2 md:hidden"
      >
        <ul className="flex flex-col">
          {nav.map((n) => (
            <li key={n.id} className="border-b border-line last:border-0">
              <a
                href={href(n.id)}
                aria-current={current(n.id)}
                onClick={() => setOpen(false)}
                className="display flex min-h-14 items-center justify-between text-2xl"
              >
                {n.label}
                {current(n.id) && <span className="size-2 rounded-full bg-accent" aria-hidden="true" />}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
