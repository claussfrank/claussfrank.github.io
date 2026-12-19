"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "./Icons";

/** Velocidad de reproducción de las portadas (1 = original). 0.6 alarga un video de 8 s a ~13 s. */
const RATE = 0.6;

/**
 * Video en bucle, sin sonido, con botón para pausar (WCAG 2.2.2: todo lo que se
 * mueve más de 5 s debe poder detenerse). Con "reducir movimiento" no arranca solo:
 * se ve el primer cuadro (poster) y la persona decide si lo reproduce.
 */
export function CoverVideo({
  src,
  poster,
  label,
  pauseLabel = "Pausar video",
  playLabel = "Reproducir video",
}: {
  src: string;
  poster: string;
  /** Descripción del contenido del video (texto alternativo) */
  label: string;
  pauseLabel?: string;
  playLabel?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Más lento que el original: el video sigue corriendo mientras se baja por la portada con zoom
    video.defaultPlaybackRate = RATE;
    video.playbackRate = RATE;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Si el navegador bloquea la reproducción automática, se queda el poster
    video.play().catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute bottom-3 right-3 inline-flex size-11 items-center justify-center rounded-full bg-bg/90 text-ink shadow-sm transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {playing ? <Pause /> : <Play />}
      </button>
    </>
  );
}
