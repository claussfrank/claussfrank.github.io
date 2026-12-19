"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Un solo observador para toda la página: añade .is-in a los elementos .reveal y
 * .draw cuando entran en pantalla. El contenido ya viene en el HTML; sin JS no se
 * oculta nada (la clase .js en <html> es la que activa el estado inicial oculto).
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("reveal-ready");
    const els = document.querySelectorAll<HTMLElement>(".reveal:not(.is-in), .draw:not(.is-in)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
