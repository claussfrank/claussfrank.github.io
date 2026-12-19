"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "./Icons";

/**
 * Carril de habilidades (patrón WAI-ARIA "carousel", sin reproducción automática).
 * Fichas de 400px (85% en celular): en escritorio se ven 2 completas y asoma la tercera.
 * Avanza de una en una con las flechas, el dedo, el trackpad o el teclado
 * (flechas ← → con el carril enfocado). Las tarjetas llegan renderizadas del servidor.
 */
export function SkillsCarousel({
  label,
  names,
  children,
  prevLabel,
  nextLabel,
  ofWord,
  carouselWord,
  slideRole,
}: {
  label: string;
  names: string[];
  children: ReactNode;
  prevLabel: string;
  nextLabel: string;
  ofWord: string;
  carouselWord: string;
  slideRole: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children);
  const total = slides.length;
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(1);
  const [atEnd, setAtEnd] = useState(false);

  // Primera tarjeta visible, cuántas caben y si ya se llegó al final
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const items = [...el.children] as HTMLElement[];
        if (!items.length) return;
        const gap = items.length > 1 ? items[1].offsetLeft - items[0].offsetLeft - items[0].offsetWidth : 0;
        let best = 0;
        items.forEach((item, i) => {
          if (Math.abs(item.offsetLeft - el.scrollLeft) < Math.abs(items[best].offsetLeft - el.scrollLeft)) best = i;
        });
        const max = el.scrollWidth - el.clientWidth;
        // Solo cuentan las fichas completas (la que asoma no)
        setVisible(Math.max(1, Math.floor((el.clientWidth + gap + 1) / (items[0].offsetWidth + gap))));
        setActive(best);
        setAtEnd(el.scrollLeft >= max - 2);
      });
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = useCallback((i: number) => {
    const el = track.current;
    const target = el?.children[i] as HTMLElement | undefined;
    if (!el || !target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  const last = Math.min(total, active + visible);
  const arrow =
    "inline-flex size-11 items-center justify-center rounded-full border border-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-30 motion-reduce:transition-none";

  return (
    // role="group" (patrón de carrusel APG): no crea otra zona con el mismo nombre que la sección
    <div role="group" aria-roledescription={carouselWord} aria-label={label} className="reveal">
      {/* Contador + flechas, juntos a la derecha */}
      <div className="mb-5 flex items-center justify-end gap-3">
        <p className="eyebrow" aria-live="polite" aria-atomic="true">
          <span aria-hidden="true">
            <span className="text-accent">
              {pad(active + 1)}
              {visible > 1 && `–${pad(last)}`}
            </span>{" "}
            / {pad(total)}
          </span>
          <span className="sr-only">
            {visible > 1 ? `${active + 1}–${last}` : active + 1} {ofWord} {total}: {names.slice(active, last).join(", ")}
          </span>
        </p>
        <div className="flex gap-2">
          <button type="button" className={`${arrow} text-ink hover:bg-ink hover:text-bg`} onClick={() => goTo(active - 1)} disabled={active === 0} aria-label={prevLabel}>
            <ArrowLeft />
          </button>
          <button type="button" className={`${arrow} bg-ink text-bg hover:bg-transparent hover:text-ink`} onClick={() => goTo(active + 1)} disabled={atEnd} aria-label={nextLabel}>
            <ArrowRight />
          </button>
        </div>
      </div>

      {/* Carril deslizable */}
      <div
        ref={track}
        tabIndex={0}
        aria-label={label}
        className="relative flex snap-x snap-mandatory gap-6 md:gap-10 overflow-x-auto overscroll-x-contain scrollbar-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription={slideRole}
            aria-label={`${i + 1} ${ofWord} ${total}: ${names[i]}`}
            className="w-[min(400px,85%)] shrink-0 snap-start"
          >
            {slide}
          </div>
        ))}
      </div>
    </div>
  );
}
