"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cifra que cuenta desde 0 al entrar en pantalla (spec §5, solo en "Resultados medidos").
 * - El HTML del build ya trae la cifra final: sin JS se ve completa.
 * - Anima enteros al inicio del texto, con signo y miles opcionales ("39", "14 s", "+3,905%");
 *   decimales ("298.0") se quedan fijos.
 * - Los lectores de pantalla leen siempre la cifra final (la animación va en aria-hidden).
 * - Con "reducir movimiento" no anima.
 */
export function CountUp({ value }: { value: string }) {
  const m = /^(\+?)(\d{1,3}(?:,\d{3})+|\d+)(?![.\d])(.*)$/.exec(value);
  const sign = m?.[1] ?? "";
  const target = m ? Number(m[2].replaceAll(",", "")) : 0;
  const rest = m?.[3] ?? "";
  const fmt = (x: number) => (m?.[2].includes(",") ? x.toLocaleString("en-US") : String(x));
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!m || !el || target < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1200;
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / dur);
          // Misma curva orgánica del sitio (salida suave)
          setN(Math.round(target * (1 - Math.pow(1 - p, 4))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  if (!m) return <>{value}</>;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {sign}
        {fmt(n ?? target)}
        {rest}
      </span>
    </>
  );
}
