import Link from "next/link";
import Image from "next/image";
import { path } from "@/content/site";
import type { CaseStudy, Lang, Media, SkillIcon, Stat } from "@/content/types";
import { t } from "@/content/ui";
import { ArrowRight } from "./Icons";
import { CoverVideo } from "./CoverVideo";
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
export function MediaSlot({
  media,
  lang,
  className = "",
  reveal = true,
  caption = true,
}: {
  media: Media;
  lang: Lang;
  className?: string;
  /** false dentro de un carrusel: las diapositivas fuera de pantalla no deben quedar ocultas */
  reveal?: boolean;
  caption?: boolean;
}) {
  const ui = t(lang);
  const fig = `${reveal ? "reveal " : ""}flex flex-col ${className}`;
  // Ya hay imagen en public/ (ready: true): se muestra en lugar del recuadro pendiente
  if (media.ready) {
    return (
      <figure className={fig}>
        <div
          className="media-frame relative overflow-hidden rounded-[var(--radius-card)] bg-surface"
          style={{ aspectRatio: media.ratio ?? "16 / 9" }}
        >
          <Image src={media.src} alt={media.alt} fill sizes="(min-width: 1024px) 860px, 100vw" className="object-cover" />
        </div>
      </figure>
    );
  }
  // Ya hay video: se muestra en lugar del recuadro pendiente
  if (media.video) {
    return (
      <figure className={fig}>
        <div
          className="media-frame relative overflow-hidden rounded-[var(--radius-card)] bg-ink"
          style={{ aspectRatio: media.ratio ?? "16 / 9" }}
        >
          <CoverVideo
            src={media.video.src}
            poster={media.video.poster}
            label={media.alt}
            pauseLabel={ui.media.pause}
            playLabel={ui.media.play}
          />
        </div>
      </figure>
    );
  }
  return (
    <figure className={fig}>
      <div
        className="media-frame media-slot relative flex items-end p-5"
        style={{ aspectRatio: media.ratio ?? "16 / 9" }}
        role="img"
        aria-label={`${ui.media.pending}: ${media.alt}`}
        data-src={media.src}
      >
        <span className="eyebrow rounded-full bg-bg/90 px-3 py-1.5 text-ink-2" aria-hidden="true">
          {ui.media.pending}
          {media.optional ? ` ${ui.media.optional}` : ""}
          {media.size ? ` · ${media.size}` : ""}
        </span>
      </div>
      {caption && <figcaption className="mt-3 text-sm text-ink-2">{media.label}</figcaption>}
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

export function Tags({ tags, label }: { tags: CaseStudy["tags"]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {tags.map((t) => (
        <li key={t.label} className={`tag ${t.sage ? "tag-sage" : ""}`}>
          {t.label}
        </li>
      ))}
    </ul>
  );
}

/** Tarjeta modular de caso de estudio (Home) */
export function CaseCard({
  data,
  lang,
  index,
  mediaSize,
}: {
  data: CaseStudy;
  lang: Lang;
  index: number;
  /** Medida de exportación de la imagen de esta tarjeta, p. ej. "1300 × 800 px" */
  mediaSize: string;
}) {
  const ui = t(lang);
  // Misma altura para todas las imágenes: 16:10 en móvil (1 columna), fija desde tablet
  const frame = "relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] md:aspect-auto md:h-72 lg:h-[400px]";
  // Efecto cristal al hacer hover o al enfocar la tarjeta con teclado
  const glass =
    "pointer-events-none absolute inset-0 flex items-center justify-center rounded-[inherit] bg-bg/10 opacity-0 backdrop-blur-[2px] ring-1 ring-inset ring-white/40 transition-opacity duration-500 ease-organic group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none";

  return (
    <article
      className="card card-link reveal group relative flex h-full flex-col overflow-hidden"
      style={{ "--reveal-delay": `${(index % 2) * 90}ms` } as React.CSSProperties}
    >
      <div className="p-3">
        {data.card ? (
          <div className={frame} aria-hidden="true">
            {/* Decorativa: el título enlazado ya describe la tarjeta */}
            <Image src={data.card.image} alt="" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
            <div className={glass}>
              {/* Pastilla "Ver caso →": sube un poco al aparecer el cristal */}
              <span className="inline-flex translate-y-2 items-center gap-2 rounded-full bg-bg/90 px-5 py-2.5 text-[0.95rem] font-medium text-ink shadow-sm transition-transform duration-500 ease-organic group-hover:translate-y-0 group-focus-within:translate-y-0 motion-reduce:translate-y-0 motion-reduce:transition-none">
                {ui.card.view}
                <ArrowRight className="text-accent" />
              </span>
            </div>
          </div>
        ) : (
          <div className={`media-slot flex items-end p-4 ${frame}`} aria-hidden="true">
            <span className="eyebrow rounded-full bg-bg/90 px-3 py-1.5">
              {ui.media.pending} · {mediaSize}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 px-6 pb-7 pt-3 md:px-8">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-accent" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          {data.eyebrow}
        </p>
        <h3 className="display h3 text-balance">
          {/* El enlace cubre toda la tarjeta (::after) para un objetivo táctil amplio */}
          <Link
            href={path(lang, `/${data.slug}`)}
            className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] focus-visible:outline-none"
          >
            {data.title}
          </Link>
        </h3>
        <p className="text-base text-ink-2">
          <span className="sr-only">{ui.card.role}</span>
          {data.cardRole}
        </p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          <Tags tags={data.tags} label={ui.caseStudy.tags} />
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
