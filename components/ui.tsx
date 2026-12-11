import Link from "next/link";
import Image from "next/image";
import { path } from "@/content/site";
import type { CaseStudy, LegacyCase, Lang, Media, SkillIcon, Stat } from "@/content/types";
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

/** Pregunta con los dos signos (¿ ?) en color; en inglés solo el final */
export function Question({ text }: { text: string }) {
  const open = text.startsWith("¿");
  return (
    <>
      {open && <span className="dot">¿</span>}
      {open ? text.slice(1) : text}
      <span className="dot">?</span>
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
  fit = "cover",
}: {
  media: Media;
  lang: Lang;
  className?: string;
  /** "contain": la imagen completa sin recortar, sobre fondo crema (antes/después, tablas) */
  fit?: "cover" | "contain";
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
          className={`media-frame relative overflow-hidden rounded-[var(--radius-card)] ${fit === "contain" ? "bg-bg" : "bg-surface"}`}
          style={{ aspectRatio: media.ratio ?? "16 / 9" }}
        >
          <Image
            src={media.src}
            alt={media.alt}
            fill
            sizes="(min-width: 1024px) 860px, 100vw"
            className={fit === "contain" ? "object-contain" : "object-cover"}
          />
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

export function Tags({ tags, label }: { tags: LegacyCase["tags"]; label: string }) {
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

/** Marcador de sección (estilo cartel): número + nombre a la izquierda, folio a la derecha.
 *  Es decorativo: el encabezado real de la sección viene después. */
export function SectionMarker({
  index,
  label,
  total,
  folio = "Claudia Franco",
}: {
  index: string;
  label: string;
  total: string;
  /** Texto del folio de la derecha: "Claudia Franco" en el Home, el nombre del caso en los casos */
  folio?: string;
}) {
  return (
    <div className="marker eyebrow" aria-hidden="true">
      <span>
        <span className="text-accent">{index}</span> — {label}
      </span>
      <span className="hidden sm:inline">
        {folio} — {index} / {total}
      </span>
    </div>
  );
}

/** Fila de proyecto del Home: número · eyebrow + título + rol · imagen. Toda la fila es el enlace. */
export function ProjectRow({ data, lang, index }: { data: CaseStudy; lang: Lang; index: number }) {
  const ui = t(lang);
  return (
    <li
      className="reveal group relative grid gap-5 border-t border-line py-8 md:grid-cols-[4rem_minmax(0,1fr)_14rem] md:items-start md:gap-8 md:py-10 lg:grid-cols-[5.5rem_minmax(0,1fr)_20rem] lg:gap-12 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent"
      style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
    >
      {/* Número grande: gris en reposo, acento al hover/foco de la fila */}
      <span
        className="poster hidden text-[clamp(2.5rem,1.8rem+1.6vw,3.5rem)] text-ink-2 transition-colors duration-300 ease-organic group-hover:text-accent group-has-[a:focus-visible]:text-accent md:block"
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex flex-col gap-3">
        <p className="eyebrow">
          <span className="text-accent md:hidden" aria-hidden="true">
            {String(index + 1).padStart(2, "0")} ·{" "}
          </span>
          {data.eyebrow}
        </p>
        <h3 className="display max-w-[26ch] text-[clamp(1.5rem,1.1rem+1.4vw,2.375rem)] leading-[1.1]">
          {/* El enlace cubre toda la fila (::after); la imagen lleva pointer-events-none para no taparlo */}
          <Link href={path(lang, `/${data.slug}`)} className="after:absolute after:inset-0 focus-visible:outline-none">
            {data.title}
          </Link>
        </h3>
        <p className="text-base text-ink-2">
          <span className="sr-only">{ui.card.role}</span>
          {data.cardRole}
        </p>
        {/* Evidencia: una cifra o hecho real del caso (pill: solo informa) */}
        <span className="pill self-start">{data.evidence}</span>
        <span className="arrow eyebrow mt-1 inline-flex items-center gap-2 text-ink" aria-hidden="true">
          {ui.card.view}
          {/* 24px → 32px al hover con scale (no mueve el texto ni cambia la altura de la fila) */}
          <ArrowRight className="size-6 origin-left text-accent transition-transform duration-300 ease-organic group-hover:translate-x-2 group-hover:scale-[1.3334] motion-reduce:transition-none" />
        </span>
      </div>
      <div className="pointer-events-none relative order-first aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-surface md:order-none md:aspect-[4/3]" aria-hidden="true">
        {data.card && (
          // Decorativa: el título enlazado ya describe la fila
          <Image
            src={data.card.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 20rem, (min-width: 768px) 14rem, 100vw"
            className="object-cover transition-transform duration-700 ease-organic group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        )}
      </div>
    </li>
  );
}

/** Habilidad blanda: sin caja, separada por una línea arriba (como una ficha).
 *  Va dentro de SkillsCarousel, por eso no lleva "reveal" (las de fuera de pantalla quedarían ocultas). */
export function SkillItem({
  icon,
  tool,
  title,
  text,
  index,
}: {
  icon: SkillIcon;
  tool: string;
  title: string;
  text: string;
  index: number;
}) {
  return (
    <div className="group flex h-full flex-col gap-4 border-t border-ink pt-6">
      <div className="flex items-start justify-between">
        <span className="draw text-ink transition-transform duration-500 ease-organic group-hover:-rotate-6">
          <ToolIcon name={icon} />
        </span>
        <span className="eyebrow" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} · {tool}
        </span>
      </div>
      <h3 className="display h3">
        <Dotted text={title} />
      </h3>
      <p className="text-base leading-relaxed text-ink-2">{text}</p>
    </div>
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
