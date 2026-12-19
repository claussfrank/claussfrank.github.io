"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Portada con zoom ligado al scroll (referencia: ricardoada.me/nubank).
 * Escritorio: el marco se queda fijo (sticky) durante ~1.5 pantallas de scroll y el video
 * se acerca de 1× a 1.1×; al subir se aleja. Celular: sin fijar, el zoom ocurre mientras
 * la portada cruza la pantalla. Con "reducir movimiento": sin fijar y sin zoom.
 * Solo escribe la variable --zoom (0 → 1); el escalado y el sticky viven en globals.css.
 */
export function ScrollZoom({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const desktop = window.matchMedia("(min-width: 768px)");
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Fijo: de que entra por abajo a que su final llega al borde inferior.
      // Sin fijar: todo el cruce por la pantalla.
      const span = desktop.matches ? r.height : r.height + vh;
      const p = Math.min(1, Math.max(0, (vh - r.top) / span));
      el.style.setProperty("--zoom", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const start = () => {
      stop();
      if (!motion.matches) return el.style.removeProperty("--zoom");
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    };

    start();
    motion.addEventListener("change", start);
    desktop.addEventListener("change", start);
    return () => {
      stop();
      motion.removeEventListener("change", start);
      desktop.removeEventListener("change", start);
    };
  }, []);

  return (
    <div ref={wrap} className="scroll-zoom">
      <div className="scroll-zoom-sticky">
        <div className="scroll-zoom-frame">{children}</div>
      </div>
    </div>
  );
}
