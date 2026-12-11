"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "./Icons";

/**
 * Carrusel accesible (patrón WAI-ARIA "carousel"), sin reproducción automática:
 * - Desliza con el dedo / trackpad (scroll-snap) o con las flechas y los nombres.
 * - Anuncia "Pantalla 2 de 5: …" a lectores de pantalla al cambiar.
 * - Las diapositivas llegan ya renderizadas desde el servidor (children); este
 *   componente solo se encarga del movimiento.
 */
export function ScreensCarousel({
  label,
  names,
  children,
  prevLabel = "Pantalla anterior",
  nextLabel = "Pantalla siguiente",
  slideWord = "Pantalla",
  ofWord = "de",
  carouselWord = "carrusel",
  slideRole = "diapositiva",
}: {
  label: string;
  names: string[];
  children: ReactNode;
  prevLabel?: string;
  nextLabel?: string;
  slideWord?: string;
  ofWord?: string;
  carouselWord?: string;
  slideRole?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const slides = Children.toArray(children);
  const total = slides.length;

  // Diapositiva activa = la que está más cerca del borde izquierdo del carril
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const items = [...el.children] as HTMLElement[];
        let best = 0;
        items.forEach((item, i) => {
          if (Math.abs(item.offsetLeft - el.scrollLeft) < Math.abs(items[best].offsetLeft - el.scrollLeft)) best = i;
        });
        setActive(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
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
  const arrow =
    "inline-flex size-11 items-center justify-center rounded-full border border-ink transition-colors hover:bg-ink hover:text-bg disabled:pointer-events-none disabled:opacity-30";

  return (
    <section aria-roledescription={carouselWord} aria-label={label} className="reveal my-10">
      {/* Controles: contador + flechas */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="eyebrow" aria-live="polite" aria-atomic="true">
          <span className="text-accent">{pad(active + 1)}</span> / {pad(total)}
          <span className="sr-only">
            {" "}
            · {slideWord} {active + 1} {ofWord} {total}: {names[active]}
          </span>
        </p>
        <div className="flex gap-2">
          <button type="button" className={arrow} onClick={() => goTo(active - 1)} disabled={active === 0} aria-label={prevLabel}>
            <ArrowLeft />
          </button>
          <button
            type="button"
            className={arrow}
            onClick={() => goTo(active + 1)}
            disabled={active === total - 1}
            aria-label={nextLabel}
          >
            <ArrowRight />
          </button>
        </div>
      </div>

      {/* Carril deslizable */}
      <div
        ref={track}
        tabIndex={0}
        aria-label={label}
        className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain rounded-[var(--radius-card)] [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription={slideRole}
            aria-label={`${i + 1} ${ofWord} ${total}: ${names[i]}`}
            className="w-[88%] shrink-0 snap-start md:w-full"
          >
            {slide}
          </div>
        ))}
      </div>

      {/* Saltar a una pantalla por su nombre */}
      <ul className="mt-5 flex flex-wrap gap-2">
        {names.map((n, i) => (
          <li key={n}>
            <button
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === active ? "true" : undefined}
              className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-3 py-2 text-sm transition-colors md:px-4 ${
                i === active ? "border-ink bg-ink text-bg" : "border-line text-ink-2 hover:border-ink hover:text-ink"
              }`}
            >
              {/* En celular solo el número; el nombre completo desde tablet (y siempre para lector de pantalla) */}
              <span aria-hidden="true" className="font-sans text-xs font-semibold md:mr-2 md:opacity-70">
                {pad(i + 1)}
              </span>
              <span className="sr-only md:not-sr-only">{n}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
