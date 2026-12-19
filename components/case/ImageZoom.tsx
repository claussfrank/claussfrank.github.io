"use client";

import { useRef, useState } from "react";
import type { Media } from "@/content/types";
import { ArrowLeft, ArrowRight, Close, ZoomIn } from "../Icons";

/**
 * Botón "Ampliar" + capturas a pantalla completa (handoff §2 "Zoom de imagen").
 * Usa <dialog> nativo con showModal(): atrapa el foco, cierra con Esc y al cerrar
 * devuelve el foco al botón "Ampliar". Clic fuera de las imágenes también cierra.
 * Muestra todas las capturas recibidas (antes y después) a mayor tamaño.
 * Escritorio: clic en las imágenes alterna 1× / 2×. Celular: se puede pellizcar (no se bloquea touch-action).
 * Clic en la imagen (capa invisible) también abre el diálogo.
 * Con `nav` (carrusel de pantallas): flechas ← → (botones y teclado) para pasar de pantalla sin
 * cerrar; el carrusel de la página se mueve a la par, así al cerrar queda en la última vista.
 * En 2× las teclas ← → desplazan la imagen (no cambian de pantalla).
 * Solo se muestra cuando las imágenes ya existen (archivo en public/).
 */
export function ImageZoom({
  images,
  label,
  strings,
  nav,
}: {
  images: { media: Media; caption: string }[];
  /** Nombre accesible del botón, p. ej. "Ampliar Aviso de Privacidad, antes y después" */
  label: string;
  strings: { open: string; dialog: string; close: string; hint: string };
  /** Navegación entre imágenes de una secuencia (solo el carrusel de pantallas) */
  nav?: { prev: () => void; next: () => void; prevLabel: string; nextLabel: string; announce: string };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [big, setBig] = useState(false);
  // Solo se anuncia al cambiar de pantalla dentro del zoom (no al abrirlo)
  const [spoken, setSpoken] = useState(false);
  const open = () => {
    setBig(false);
    setSpoken(false);
    dialog.current?.showModal();
  };
  const go = (fn: () => void) => {
    setBig(false);
    setSpoken(true);
    fn();
  };
  const navBtn =
    "fixed bottom-4 z-10 inline-flex size-11 items-center justify-center rounded-full border border-[#f4efe6] bg-[#222423]/70 text-[#f4efe6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4f9f] md:bottom-auto md:top-1/2 md:-translate-y-1/2";

  return (
    <>
      {/* Clic en cualquier parte de la imagen también amplía. Es solo para ratón/táctil:
          el teclado y los lectores de pantalla usan el botón "Ampliar" (no se duplica). */}
      <div aria-hidden="true" onClick={open} className="absolute inset-0 cursor-zoom-in" />
      <button
        type="button"
        onClick={open}
        // Solo la lupa (+) a la vista; el nombre completo lo lee el lector de pantalla
        // y el title lo muestra como globito al pasar el ratón
        aria-label={label}
        title={strings.open}
        className="absolute right-3 top-3 z-10 inline-flex size-11 items-center justify-center rounded-full bg-ink text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <ZoomIn />
      </button>

      <dialog
        ref={dialog}
        aria-label={strings.dialog}
        className="zoom-dialog"
        // Clic en el fondo (fuera de las imágenes y del botón cerrar) cierra el diálogo
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (!nav || big) return;
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            go(e.key === "ArrowLeft" ? nav.prev : nav.next);
          }
        }}
      >
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label={strings.close}
          className="fixed right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full border border-[#f4efe6] text-[#f4efe6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4f9f]"
        >
          <Close />
        </button>
        {nav && (
          <>
            <button type="button" onClick={() => go(nav.prev)} aria-label={nav.prevLabel} className={`${navBtn} left-4`}>
              <ArrowLeft />
            </button>
            <button type="button" onClick={() => go(nav.next)} aria-label={nav.nextLabel} className={`${navBtn} right-4`}>
              <ArrowRight />
            </button>
            <p className="sr-only" aria-live="polite">
              {spoken ? nav.announce : ""}
            </p>
          </>
        )}
        <button
          type="button"
          aria-pressed={big}
          onClick={() => setBig((b) => !b)}
          className={`grid shrink-0 gap-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff4f9f] md:grid-flow-col ${
            big ? "cursor-zoom-out" : "cursor-zoom-in"
          }`}
        >
          {images.map(({ media, caption }) => (
            <span key={media.src} className="grid justify-items-center gap-2">
              <span className="eyebrow">
                <span className="text-[#f4efe6]">{caption}</span>
              </span>
              {/* Captura a resolución completa (sin optimizador: export estático) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={media.src}
                alt={media.alt}
                className={
                  big
                    ? "w-[180vw] max-w-none md:w-[90vw]"
                    : // Una sola imagen usa todo el ancho; dos van lado a lado en escritorio
                      `w-auto max-w-[92vw] object-contain ${images.length > 1 ? "max-h-[40svh] md:max-h-[84svh] md:max-w-[44vw]" : "max-h-[84svh]"}`
                }
              />
            </span>
          ))}
          <span className="sr-only">{strings.hint}</span>
        </button>
      </dialog>
    </>
  );
}
