// Ilustraciones de línea fina PROVISIONALES (Claudia hará el rediseño completo de
// ilustraciones). Todas son decorativas: aria-hidden y sin texto.
// Cada trazo usa pathLength="1" para poder "dibujarse" con stroke-dashoffset.

import type { SkillIcon } from "@/content/types";

type P = { className?: string };
const svg = {
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

/** Subrayado a mano alzada bajo una palabra clave */
export const Underline = ({ className }: P) => (
  <svg {...svg} viewBox="0 0 400 24" preserveAspectRatio="none" className={className}>
    <path
      pathLength={1}
      d="M4 16c60-8 130-11 200-9 62 2 120 5 190-3"
      stroke="var(--c-accent)"
      strokeWidth={3}
    />
    <path
      pathLength={1}
      d="M40 21c70-5 160-6 300-4"
      stroke="var(--c-mist)"
      strokeWidth={1.5}
    />
  </svg>
);

/** Óvalo que enmarca una palabra */
export const Oval = ({ className }: P) => (
  <svg {...svg} viewBox="0 0 220 90" preserveAspectRatio="none" className={className}>
    <path
      pathLength={1}
      d="M120 8C60 4 10 22 8 46c-2 26 52 40 112 38 58-2 96-18 94-42C212 18 160 6 98 10"
      stroke="var(--c-accent)"
      strokeWidth={1.75}
    />
  </svg>
);

/** Rama botánica abstracta */
export const Branch = ({ className }: P) => (
  <svg {...svg} viewBox="0 0 160 320" className={className}>
    <g stroke="var(--c-mist)" strokeWidth={1.25}>
      <path pathLength={1} d="M80 316C78 240 86 160 76 90 70 50 82 20 96 4" />
      <path pathLength={1} d="M79 250c-22-6-40-24-46-48 22 4 40 20 46 48Z" />
      <path pathLength={1} d="M81 200c20-8 36-28 40-52-20 6-36 24-40 52Z" />
      <path pathLength={1} d="M78 150c-20-8-34-26-36-48 20 6 34 24 36 48Z" />
      <path pathLength={1} d="M79 104c16-8 28-24 30-42-16 6-28 20-30 42Z" />
      <path pathLength={1} d="M84 56c-12-6-20-18-20-32 12 5 20 16 20 32Z" />
    </g>
    <circle cx="96" cy="6" r="3" fill="var(--c-accent)" />
  </svg>
);

/** Luna de línea fina para el hero (placeholder de la ilustración de la luna) */
export const Moon = ({ className }: P) => (
  <svg {...svg} viewBox="0 0 320 320" className={className}>
    <g stroke="var(--c-text)" strokeWidth={1.4}>
      <path pathLength={1} d="M214 46A124 124 0 1 0 274 214 104 104 0 1 1 214 46Z" />
      <path pathLength={1} d="M118 120a14 12 0 1 0 1 0" />
      <path pathLength={1} d="M92 196a22 18 0 1 0 1 0" />
      <path pathLength={1} d="M160 236a10 9 0 1 0 1 0" />
    </g>
    <g stroke="var(--c-mist)" strokeWidth={1}>
      <path pathLength={1} d="M20 286c60-14 130-16 210-6 30 4 54 4 80-2" />
      <path pathLength={1} d="M48 300c50-8 110-8 170-2" />
    </g>
    {/* Estrellas: el acento ciruela como detalle de autoría */}
    <g stroke="var(--c-accent)" strokeWidth={1.6}>
      <path pathLength={1} d="M262 70v18M253 79h18" />
      <path pathLength={1} d="M290 128v10M285 133h10" />
    </g>
    <circle cx="236" cy="24" r="2.5" fill="var(--c-accent)" />
  </svg>
);

/* ── Herramientas de la mochila (Habilidades Blandas) ─────────── */

const tool = { ...svg, viewBox: "0 0 64 64", width: 56, height: 56 };

const Boots = ({ className }: P) => (
  <svg {...tool} className={className}>
    <g stroke="currentColor" strokeWidth={1.5}>
      <path pathLength={1} d="M14 8h14v26c0 2 2 4 6 5l12 3c4 1 6 4 6 8v4H10V12c0-2 2-4 4-4Z" />
      <path pathLength={1} d="M10 50h42" />
      <path pathLength={1} d="M28 18h-6M28 24h-6M28 30h-6" />
    </g>
    <path pathLength={1} d="M14 8c4-4 10-4 14 0" stroke="var(--c-accent)" strokeWidth={1.8} />
  </svg>
);

const MapIcon = ({ className }: P) => (
  <svg {...tool} className={className}>
    <g stroke="currentColor" strokeWidth={1.5}>
      <path pathLength={1} d="M6 14l16-6 20 6 16-6v42l-16 6-20-6-16 6Z" />
      <path pathLength={1} d="M22 8v42M42 14v42" />
    </g>
    <path
      pathLength={1}
      d="M12 40c6-2 8-10 14-12s10 6 16 2 6-12 12-14"
      stroke="var(--c-accent)"
      strokeWidth={1.8}
    />
  </svg>
);

const Lamp = ({ className }: P) => (
  <svg {...tool} className={className}>
    <g stroke="currentColor" strokeWidth={1.5}>
      <path pathLength={1} d="M24 4h16M26 4c-2 4-6 6-6 10h24c0-4-4-6-6-10" />
      <path pathLength={1} d="M18 14h28l-2 32H20Z" />
      <path pathLength={1} d="M16 46h32v6H16Z" />
      <path pathLength={1} d="M22 52l-2 8h24l-2-8" />
    </g>
    <path pathLength={1} d="M32 24c-4 5-4 10 0 14 4-4 4-9 0-14Z" stroke="var(--c-accent)" strokeWidth={1.8} />
  </svg>
);

const Rope = ({ className }: P) => (
  <svg {...tool} className={className}>
    <g stroke="currentColor" strokeWidth={1.5}>
      <path pathLength={1} d="M32 10c14 0 22 8 22 18s-10 18-22 18S10 38 10 28s8-18 22-18Z" />
      <path pathLength={1} d="M32 16c10 0 16 5 16 12s-7 12-16 12-16-5-16-12 6-12 16-12Z" />
    </g>
    <path pathLength={1} d="M30 44c-2 6-6 10-10 14M34 44c2 6 4 10 8 14" stroke="var(--c-accent)" strokeWidth={1.8} />
  </svg>
);

const Compass = ({ className }: P) => (
  <svg {...tool} className={className}>
    <g stroke="currentColor" strokeWidth={1.5}>
      <path pathLength={1} d="M32 6a26 26 0 1 1 0 52 26 26 0 0 1 0-52Z" />
      <path pathLength={1} d="M32 10v4M32 50v4M10 32h4M50 32h4" />
    </g>
    <path pathLength={1} d="M40 22 35 35 24 42l5-13Z" stroke="var(--c-accent)" strokeWidth={1.8} />
  </svg>
);

const tools: Record<SkillIcon, (p: P) => React.JSX.Element> = {
  boots: Boots,
  map: MapIcon,
  lamp: Lamp,
  rope: Rope,
  compass: Compass,
};

export function ToolIcon({ name, className }: { name: SkillIcon; className?: string }) {
  const Icon = tools[name];
  return <Icon className={className} />;
}
