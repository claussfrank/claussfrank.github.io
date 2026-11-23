import Link from "next/link";
import type { Media, Stat, CaseStudy } from "@/content/cases";
import type { SkillIcon } from "@/content/home";
import { ArrowRight } from "./Icons";
import { ToolIcon } from "./Strokes";

/** Renderiza **negritas** dentro de un texto plano */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))}
    </>
  );
}

/** Título con el punto (o signo) final en ciruela */
export function Dotted({ text, mark = "." }: { text: string; mark?: string }) {
  return (
    <>
      {text}
      {/* El punto final es decorativo; "?" o "!" sí se leen */}
      <span className="dot" aria-hidden={mark === "." ? true : undefined}>
        {mark}
      </span>
    </>
  );
}

/** Espacio reservado de imagen: reserva aspect-ratio y documenta ruta + alt */
export function MediaSlot({ media, className = "" }: { media: Media; className?: string }) {
  return (
    <figure className={`reveal flex flex-col ${className}`}>
      <div
        className="media-slot relative flex items-end p-5"
        style={{ aspectRatio: media.ratio ?? "16 / 9" }}
        role="img"
        aria-label={`Imagen pendiente: ${media.alt}`}
        data-src={media.src}
      >
        <span className="eyebrow rounded-full bg-bg/90 px-3 py-1.5 text-ink-2" aria-hidden="true">
          Imagen pendiente{media.optional ? " (opcional)" : ""}
        </span>
      </div>
      <figcaption className="mt-3 text-sm text-ink-2">{media.label}</figcaption>
    </figure>
  );
}

/** Encabezado de sección: eyebrow numerado + H2 con punto ciruela */
export function SectionHeading({
  index,
  title,
  mark,
  id,
  srOnly = false,
}: {
  index?: string;
  title: string;
  mark?: string;
  id?: string;
  srOnly?: boolean;
}) {
  if (srOnly) {
    return (
      <h2 id={id} className="sr-only">
        {title}
      </h2>
    );
  }
  return (
    <div className="reveal mb-10 flex flex-col gap-4 md:mb-14">
      {index && (
        <p className="eyebrow flex items-center gap-3" aria-hidden="true">
          <span className="text-accent">{index}</span>
          <span className="h-px w-12 bg-mist" />
        </p>
      )}
      <h2 id={id} className="display h2">
        <Dotted text={title} mark={mark} />
      </h2>
    </div>
  );
}

export function Tags({ tags }: { tags: CaseStudy["tags"] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Etiquetas">
      {tags.map((t) => (
        <li key={t.label} className={`tag ${t.sage ? "tag-sage" : ""}`}>
          {t.label}
        </li>
      ))}
    </ul>
  );
}

/** Tarjeta modular de caso de estudio (Home) */
export function CaseCard({ data, index, featured = false }: { data: CaseStudy; index: number; featured?: boolean }) {
  return (
    <article
      className={`card card-link reveal group relative flex h-full flex-col overflow-hidden ${featured ? "md:flex-row" : ""}`}
      style={{ "--reveal-delay": `${(index % 2) * 90}ms` } as React.CSSProperties}
    >
      <div className={`p-3 ${featured ? "md:w-1/2" : ""}`}>
        <div
          className="media-slot flex items-end p-4"
          style={{ aspectRatio: featured ? "4 / 3" : "16 / 10" }}
          aria-hidden="true"
          data-src={data.cover.src}
        >
          <span className="eyebrow rounded-full bg-bg/90 px-3 py-1.5">Imagen pendiente</span>
        </div>
      </div>
      <div className={`flex flex-1 flex-col gap-4 px-6 pb-7 pt-3 md:px-8 ${featured ? "md:w-1/2 md:justify-center md:py-10" : ""}`}>
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          {data.eyebrow}
        </p>
        <h3 className={`display ${featured ? "h2" : "h3"} text-balance`}>
          {/* El enlace cubre toda la tarjeta (::after) para un objetivo táctil amplio */}
          <Link
            href={`/${data.slug}`}
            className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] focus-visible:outline-none"
          >
            {data.title}
          </Link>
        </h3>
        <p className="text-base text-ink-2">
          <span className="sr-only">Rol: </span>
          {data.cardRole}
        </p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          <Tags tags={data.tags} />
          <span
            className="arrow inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-ink"
            aria-hidden="true"
          >
            <ArrowRight />
          </span>
        </div>
      </div>
    </article>
  );
}

/** Micro-tarjeta de habilidad blanda */
export function SkillCard({
  icon,
  tool,
  title,
  text,
  index,
  className = "",
}: {
  icon: SkillIcon;
  tool: string;
  title: string;
  text: string;
  index: number;
  className?: string;
}) {
  return (
    <article
      className={`card reveal group flex flex-col gap-5 p-7 md:p-8 ${className}`}
      style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as React.CSSProperties}
    >
      <div className="flex items-start justify-between">
        <span className="draw text-ink transition-transform duration-500 ease-organic group-hover:-rotate-6">
          <ToolIcon name={icon} />
        </span>
        <span className="eyebrow" aria-hidden="true">
          {tool}
        </span>
      </div>
      <h3 className="display h3">
        <Dotted text={title} />
      </h3>
      <p className="text-base leading-relaxed text-ink-2">{text}</p>
    </article>
  );
}

export function StatBlock({ items, caption }: { items: Stat[]; caption?: string }) {
  return (
    <div className="reveal my-10">
      {caption && <p className="eyebrow mb-3">{caption}</p>}
      <dl
        className={`grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 ${
          items.length >= 3 ? "lg:grid-cols-3" : ""
        }`}
      >
        {items.map((s) => (
          <div key={s.value + s.label} className="flex flex-col gap-2 bg-surface p-6">
            <dt className="order-2 text-base text-ink-2">{s.label}</dt>
            <dd className="display order-1 text-[clamp(2.25rem,1.6rem+2vw,3.25rem)] text-ink">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
