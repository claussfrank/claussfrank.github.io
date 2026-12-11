"use client";

import { useRef, useState } from "react";
import type { Media } from "@/content/types";
import { Close, ZoomIn } from "../Icons";

/**
 * Botón "Ampliar" + capturas a pantalla completa (handoff §2 "Zoom de imagen").
 * Usa <dialog> nativo con showModal(): atrapa el foco, cierra con Esc y al cerrar
 * devuelve el foco al botón "Ampliar". Clic fuera de las imágenes también cierra.
 * Muestra todas las capturas recibidas (antes y después) a mayor tamaño.
 * Escritorio: clic en las imágenes alterna 1× / 2×. Celular: se puede pellizcar (no se bloquea touch-action).
 * Solo se muestra cuando las imágenes ya existen (media.ready).
 */
export function ImageZoom({
  images,
  label,
  strings,
}: {
  images: { media: Media; caption: string }[];
  /** Nombre accesible del botón, p. ej. "Ampliar Aviso de Privacidad, antes y después" */
  label: string;
  strings: { open: string; dialog: string; close: string; hint: string };
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [big, setBig] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setBig(false);
          dialog.current?.showModal();
        }}
        aria-label={label}
        className="absolute right-3 top-3 z-10 inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <ZoomIn />
        {strings.open}
      </button>

      <dialog
        ref={dialog}
        aria-label={strings.dialog}
        className="zoom-dialog"
        // Clic en el fondo (fuera de las imágenes y del botón cerrar) cierra el diálogo
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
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
                className={big ? "w-[180vw] max-w-none md:w-[90vw]" : "max-h-[40svh] w-auto max-w-[92vw] object-contain md:max-h-[84svh] md:max-w-[44vw]"}
              />
            </span>
          ))}
          <span className="sr-only">{strings.hint}</span>
        </button>
      </dialog>
    </>
  );
}
