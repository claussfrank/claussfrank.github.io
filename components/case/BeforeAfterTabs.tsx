"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Lang, Media, Screen } from "@/content/types";
import { t } from "@/content/ui";
import { ArrowLeft, ArrowRight } from "../Icons";
import { ImageZoom } from "./ImageZoom";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Imagen 4:5 de la pantalla (antes y después ya compuestos en diseño) a todo el espacio de la caja.
 * Mientras no exista, muestra el recuadro "Imagen pendiente" con la ruta y medidas esperadas.
 */
function ScreenImage({ media, pending }: { media: Media; pending: string }) {
  return media.ready ? (
    <Image src={media.src} alt={media.alt} fill sizes="(min-width: 768px) 432px, 100vw" className="object-cover" />
  ) : (
    <div role="img" aria-label={`${pending}: ${media.alt}`} data-src={media.src} className="media-slot flex size-full items-end p-4">
      <span className="eyebrow rounded-full bg-bg/90 px-3 py-1.5" aria-hidden="true">
        {pending} · {media.size}
      </span>
    </div>
  );
}

/**
 * Comparativo antes/después por pantalla (handoff §2 "BeforeAfterCarousel").
 * Patrón ARIA Tabs: pestañas con subrayado, ← → / Inicio / Fin entre pestañas,
 * un solo panel cuyo contenido cambia. Las flechas del panel navegan en círculo
 * y se anuncian a lectores de pantalla.
 */
export function BeforeAfterTabs({ label, items, lang }: { label: string; items: Screen[]; lang: Lang }) {
  const ui = t(lang);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [announce, setAnnounce] = useState("");
  const n = items.length;
  const cur = items[active];

  const select = (i: number, { focus = false, speak = false } = {}) => {
    const k = (i + n) % n;
    setActive(k);
    const tab = tabs.current[k];
    if (focus) tab?.focus();
    // En celular las pestañas se desplazan en horizontal: mantener visible la activa
    tab?.scrollIntoView({ block: "nearest", inline: "nearest" });
    setAnnounce(speak ? `${ui.screens.slideWord} ${k + 1} ${ui.screens.of} ${n}: ${items[k].name}` : "");
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: n - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key], { focus: true });
  };

  const arrow =
    "inline-flex size-11 items-center justify-center rounded-full border border-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <div className="reveal mt-8">
      {/* Pestañas: subrayado, no pills. En celular, una sola fila con scroll horizontal */}
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKey}
        className="scrollbar-none flex gap-x-7 overflow-x-auto whitespace-nowrap border-b border-line md:flex-wrap md:whitespace-normal"
      >
        {items.map((s, i) => (
          <button
            key={s.name}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            className={`-mb-px min-h-11 shrink-0 border-b-2 text-[0.9375rem] transition-colors motion-reduce:transition-none ${
              i === active ? "border-accent font-bold text-ink" : "border-transparent font-medium text-ink-2 hover:text-ink"
            }`}
          >
            {pad(i + 1)} {s.name}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        className="mt-6 rounded-[var(--radius-card)] bg-surface p-4 md:p-7"
      >
        <div className="flex flex-wrap gap-7">
          {/* Caja 4:5 (máx. 432 × 540): una sola imagen con el antes y el después */}
          <div className="relative aspect-[4/5] w-full min-w-0 max-w-[432px] flex-[0_1_432px] overflow-hidden rounded-2xl bg-bg">
            <ScreenImage media={cur.image} pending={ui.media.pending} />
            {cur.image.ready && (
              <ImageZoom
                images={[{ media: cur.image, caption: cur.name }]}
                label={`${ui.zoom.open} ${cur.name}, ${ui.zoom.beforeAfter}`}
                strings={ui.zoom}
              />
            )}
          </div>

          <div className="flex min-w-0 flex-[1_1_360px] flex-col">
            {/* El contador va fuera del h4: el encabezado se lee solo con el nombre de la pantalla */}
            <p className="eyebrow mb-1.5" aria-hidden="true">
              <span className="text-accent">
                {ui.screens.slideWord} {pad(active + 1)} / {pad(n)}
              </span>
            </p>
            <h4 className="display mb-5 text-2xl leading-[1.1]">{cur.name}</h4>
            <dl>
              <div className="border-t border-ink pb-4 pt-3.5">
                <dt className="eyebrow mb-1.5">{ui.screens.problem}</dt>
                <dd className="text-base">{cur.asIs}</dd>
              </div>
              {/* La solución es lo protagonista: línea de 2px y texto más pesado */}
              <div className="border-t-2 border-accent pb-4 pt-3.5">
                <dt className="eyebrow mb-1.5">
                  <span className="text-accent">{ui.screens.solution}</span>
                </dt>
                <dd className="text-base font-semibold">
                  {cur.toBeIntro && <p className="mb-2">{cur.toBeIntro}</p>}
                  <ul className="grid gap-2">
                    {cur.toBe.map((t) => (
                      <li key={t} className="flex items-start gap-3">
                        {/* Viñeta en acento, alineada con la primera línea */}
                        <span className="mt-[0.6em] size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className="border-t border-ink pt-3.5">
                <dt className="eyebrow mb-2.5">{ui.screens.heuristics}</dt>
                <dd>
                  <ul>
                    {cur.heuristics.map((h) => (
                      <li key={h} className="mb-2 border-b border-line pb-2 text-base">
                        {h}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>

            {/* Contador + flechas al pie de la columna; navegación circular */}
            <div className="mt-auto flex items-center justify-end gap-3 pt-5">
              <p className="eyebrow" aria-hidden="true">
                <span className="text-accent">{pad(active + 1)}</span> / {pad(n)}
              </p>
              <button type="button" className={`${arrow} hover:bg-ink hover:text-bg`} onClick={() => select(active - 1, { speak: true })} aria-label={ui.screens.prevLabel}>
                <ArrowLeft />
              </button>
              <button type="button" className={`${arrow} bg-ink text-bg hover:bg-transparent hover:text-ink`} onClick={() => select(active + 1, { speak: true })} aria-label={ui.screens.nextLabel}>
                <ArrowRight />
              </button>
            </div>
            <p className="sr-only" aria-live="polite" aria-atomic="true">
              {announce}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
