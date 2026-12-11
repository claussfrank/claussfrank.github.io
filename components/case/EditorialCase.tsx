import Link from "next/link";
import type { ReactNode } from "react";
import { mailto, neighbors, path } from "@/content/site";
import { caseOrder, type CaseBlock, type EditorialCase as Case, type Lang, type Stat, type Step } from "@/content/types";
import { t, type UI } from "@/content/ui";
import { ArrowLeft, ArrowRight, Mail } from "../Icons";
import { Dotted, MediaSlot, Question, Rich, SectionMarker } from "../ui";
import { BeforeAfterTabs } from "./BeforeAfterTabs";

/*
 * Plantilla editorial de caso de estudio (claude/HANDOFF_plantilla_casos.md).
 * Orden fijo: encabezado → frase + cifras → bloques numerados (01…) → otros proyectos.
 * Solo tokens y clases del sistema (.poster, .eyebrow, .theme-*, .pill…); sin estilos en línea.
 */

const shell = "mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10";
const pad = (n: number) => String(n).padStart(2, "0");
/** Separación entre secciones (120px en escritorio) */
const gap = "pt-24 md:pt-30";

type Numbered = Exclude<CaseBlock, { kind: "decision" }>;
type Ctx = { lang: Lang; ui: UI; folio: string; total: number; n: number };

/* ── Piezas pequeñas ─────────────────────────────────────────────── */

function H2({ id, title, className = "" }: { id: string; title: string; className?: string }) {
  return (
    <h2 id={`h-${id}`} className={`poster t-h2 reveal ${className}`}>
      <Dotted text={title} />
    </h2>
  );
}

/** Marcador "NN — Nombre ······ Remesas — NN / TT" (decorativo) */
function Marker({ ctx, label }: { ctx: Ctx; label: string }) {
  return <SectionMarker index={pad(ctx.n)} label={label} total={pad(ctx.total)} folio={ctx.folio} />;
}

/** Etiqueta en eyebrow con el color de acento (va en un span: .eyebrow fija su propio color) */
function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`}>
      <span className="text-accent">{children}</span>
    </p>
  );
}

/** Fila de cifras: "Alcance del trabajo" o "Resultados medidos", nunca mezcladas */
function StatRow({ variant, items, ui, className = "" }: { variant: "alcance" | "resultado"; items: Stat[]; ui: UI; className?: string }) {
  return (
    <div className={`reveal min-w-0 ${className}`}>
      <Label className="mb-1">{variant === "alcance" ? ui.caseStudy.scope : ui.caseStudy.measured}</Label>
      <dl className="flex flex-wrap">
        {items.map((s) => (
          <div key={s.label} className="flex min-w-0 flex-[1_1_90px] flex-col border-t border-ink pr-4 pt-2.5">
            <dt className="eyebrow order-2 mt-1.5">{s.label}</dt>
            <dd className="poster t-stat order-1">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Título a la izquierda, texto a la derecha */
function Split({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <div className="mt-10 flex flex-wrap items-start gap-12">
      <H2 id={id} title={title} className="min-w-0 flex-[1_1_420px]" />
      <div className="min-w-0 max-w-[68ch] flex-[1_1_560px]">{children}</div>
    </div>
  );
}

/* ── Pasos de "Cómo lo resolví" ─────────────────────────────────── */

function StepHead({ n, title }: { n: number; title: string }) {
  return (
    <>
      <p className="poster t-step text-accent" aria-hidden="true">
        {pad(n)}
      </p>
      {/* H3 en Plus Jakarta Sans 800: una sola Anton por nivel */}
      <h3 className="display mb-5 mt-3 text-[1.75rem] leading-[1.1]">{title}</h3>
    </>
  );
}

function StepText({ step }: { step: Step }) {
  return (
    <>
      {step.intro && <p className="max-w-[52ch]">{step.intro}</p>}
      {step.blocks?.map((b) => (
        <div key={b.label} className="mb-5 last:mb-0">
          <Label className="mb-1.5">{b.label}</Label>
          <p>
            <Rich text={b.text} />
          </p>
        </div>
      ))}
      {step.pills && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {step.pills.map((p) => (
            <li key={p} className="pill">
              {p}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** Paso con imagen: texto siempre primero en el HTML; en pares la imagen va a la izquierda (row-reverse) */
function StepRow({ step, n, reverse, lang }: { step: Step; n: number; reverse: boolean; lang: Lang }) {
  return (
    <article className="reveal border-t border-mist pb-20 pt-8">
      <div className={`flex flex-wrap items-start gap-12 ${reverse ? "flex-row-reverse" : ""}`}>
        <div className="min-w-0 flex-[1_1_520px]">
          <StepHead n={n} title={step.title} />
          <StepText step={step} />
        </div>
        {step.media && <MediaSlot media={step.media} lang={lang} reveal={false} className="min-w-0 flex-[1_1_440px]" />}
      </div>
    </article>
  );
}

/** Paso protagonista a lo ancho: comparativo de pantallas en pestañas */
function StepScreens({ step, n, lang }: { step: Step; n: number; lang: Lang }) {
  return (
    <article className="border-t border-mist pb-20 pt-8">
      <div className="reveal">
        <StepHead n={n} title={step.title} />
        <StepText step={step} />
      </div>
      {step.screens && <BeforeAfterTabs label={step.screens.label} items={step.screens.items} lang={lang} />}
    </article>
  );
}

/* ── Bloques ─────────────────────────────────────────────────────── */

function Block({ b, ctx }: { b: Numbered; ctx: Ctx }) {
  const { lang } = ctx;
  switch (b.kind) {
    case "split":
      return (
        <section id={b.id} aria-labelledby={`h-${b.id}`} className={`${shell} ${gap}`}>
          <Marker ctx={ctx} label={b.title} />
          <Split id={b.id} title={b.title}>
            {b.paragraphs.map((p) => (
              <p key={p} className="reveal mb-5">
                <Rich text={p} />
              </p>
            ))}
            {b.callout && (
              <div className="reveal rounded-[var(--radius-card)] bg-surface px-6 py-6 md:px-8 md:py-7">
                <Label className="mb-2">{b.callout.label}</Label>
                <p>{b.callout.text}</p>
              </div>
            )}
          </Split>
        </section>
      );

    case "numbered":
      return (
        <section id={b.id} aria-labelledby={`h-${b.id}`} className={`${shell} ${gap}`}>
          <Marker ctx={ctx} label={b.title} />
          <H2 id={b.id} title={b.title} className="mt-10" />
          <ol className="mt-10 flex flex-wrap gap-x-10">
            {b.items.map((item, i) => (
              <li key={item} className="reveal flex min-w-0 flex-[1_1_480px] gap-6 border-t border-mist py-6">
                {/* Números en acento para resaltar cada restricción */}
                <span className="poster t-step w-12 shrink-0 text-accent" aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <p>
                  <Rich text={item} />
                </p>
              </li>
            ))}
          </ol>
        </section>
      );

    case "roles":
      return (
        <section id={b.id} aria-labelledby={`h-${b.id}`} className={`${shell} ${gap}`}>
          <Marker ctx={ctx} label={b.title} />
          <Split id={b.id} title={b.title}>
            <ul className="grid gap-4">
              {b.items.map((r) => (
                <li key={r.label} className="reveal flex flex-col items-start gap-3 border-t border-mist pt-4">
                  <span>{r.text}</span>
                  <span className="pill">{r.label}</span>
                </li>
              ))}
            </ul>
            {b.note && <p className="reveal mt-8">{b.note}</p>}
          </Split>
        </section>
      );

    case "steps": {
      let withMedia = 0;
      return (
        <section id={b.id} aria-labelledby={`h-${b.id}`} className={`${shell} ${gap}`}>
          <Marker ctx={ctx} label={b.title} />
          <H2 id={b.id} title={b.title} className="mt-10" />
          <div className="mt-12">
            {b.steps.map((s, i) =>
              s.screens ? (
                <StepScreens key={s.title} step={s} n={i + 1} lang={lang} />
              ) : (
                <StepRow key={s.title} step={s} n={i + 1} reverse={withMedia++ % 2 === 1} lang={lang} />
              ),
            )}
          </div>
        </section>
      );
    }

    case "result":
      return (
        <section id={b.id} aria-labelledby={`h-${b.id}`} className="theme-ink mt-24 py-24 md:mt-30">
          <div className={shell}>
            <Marker ctx={ctx} label={b.title} />
            <H2 id={b.id} title={b.title} className="mb-12 mt-10" />
            <ul className="flex flex-wrap gap-x-10">
              {b.items.map((r) => (
                <li key={r.title} className="reveal min-w-0 flex-[1_1_480px] border-t border-mist py-6">
                  <h3 className="display mb-2 text-[1.375rem] leading-[1.1]">{r.title}</h3>
                  <p className="text-base text-ink-2">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );

    case "learned":
      return (
        <section id={b.id} aria-labelledby={`h-${b.id}`} className="theme-plum py-24">
          <div className={shell}>
            <Marker ctx={ctx} label={b.title} />
            <Split id={b.id} title={b.title}>
              <p className="display reveal mb-5 text-[1.75rem] leading-[1.15]">{b.lead}</p>
              {b.paragraphs.map((p) => (
                <p key={p} className="reveal mb-5 text-ink-2 last:mb-0">
                  {p}
                </p>
              ))}
            </Split>
          </div>
        </section>
      );
  }
}

/** Ficha de decisión: arena, 3 columnas, sin número de sección */
function DecisionCard({ b }: { b: Extract<CaseBlock, { kind: "decision" }> }) {
  return (
    <div className={`${shell} pt-24`}>
      <section aria-labelledby="ficha-decision" className="reveal rounded-[var(--radius-card)] bg-surface p-6 md:p-10">
        <h2 id="ficha-decision" className="eyebrow mb-6">
          <span className="text-accent">{b.label}</span>
        </h2>
        <dl className="flex flex-wrap gap-x-10">
          {b.items.map((d) => (
            <div key={d.term} className="min-w-0 flex-[1_1_300px] border-t border-ink py-4">
              <dt className="eyebrow">{d.term}</dt>
              <dd className="mt-2 text-base">{d.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}

/* ── Página ──────────────────────────────────────────────────────── */

export default function EditorialCase({ data, lang }: { data: Case; lang: Lang }) {
  const ui = t(lang);
  const home = path(lang, "/");
  const { prev, next } = neighbors(lang, data.slug);
  const numbered = data.blocks.filter((b): b is Numbered => b.kind !== "decision");
  const base = { lang, ui, folio: data.shortName, total: numbered.length };

  return (
    <>
      {/* Encabezado: migas, folio del caso, H1, portada y ficha rápida */}
      <section aria-labelledby="titulo-caso" className="pt-28 md:pt-36">
        <div className={shell}>
          <nav aria-label={ui.caseStudy.breadcrumb} className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-2">
              <li>
                <Link href={home} className="link-inline">
                  {ui.caseStudy.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`${home}#proyectos`} className="link-inline">
                  {ui.caseStudy.projects}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {data.shortName}
              </li>
            </ol>
          </nav>
          <p className="marker eyebrow">
            <span>{data.eyebrow}</span>
            <span className="shrink-0">
              {ui.caseStudy.caseWord} {pad(caseOrder.indexOf(data.slug) + 1)} / {pad(caseOrder.length)}
            </span>
          </p>
          <h1 id="titulo-caso" className="poster t-case reveal mb-12 mt-10 max-w-[1100px]">
            <Dotted text={data.title} />
          </h1>
          <MediaSlot media={data.cover} lang={lang} />
          <dl className="reveal flex flex-wrap border-b border-mist">
            {data.facts.map((f) => (
              <div key={f.label} className="min-w-0 flex-[1_1_220px] border-t border-mist py-5 pr-6">
                <dt className="eyebrow">{f.label}</dt>
                <dd className="mt-1.5">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Frase de negocio + cifras */}
      <div className={`${shell} pt-24`}>
        <div className="flex flex-wrap items-end gap-12">
          <figure className="reveal min-w-0 flex-[1_1_520px]">
            <blockquote className="display text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] leading-[1.1]">
              <p>“{data.brief.quote.text}”</p>
            </blockquote>
            <figcaption className="eyebrow mt-4">{data.brief.quote.cite}</figcaption>
          </figure>
          <StatRow {...data.brief.stats} ui={ui} className="flex-[1_1_420px]" />
        </div>
      </div>

      {/* Bloques numerados 01…NN (la ficha de decisión no lleva número) */}
      {data.blocks.map((b) =>
        b.kind === "decision" ? (
          <DecisionCard key={b.label} b={b} />
        ) : (
          <Block key={b.id} b={b} ctx={{ ...base, n: numbered.indexOf(b) + 1 }} />
        ),
      )}

      {/* Otros proyectos (solo texto, circular) + CTA */}
      <section aria-labelledby="otros" className={`${shell} py-24`}>
        <h2 id="otros" className="eyebrow mb-6">
          {ui.caseStudy.more}
        </h2>
        <div className="flex flex-wrap gap-x-12 gap-y-6">
          {[
            { c: prev, dir: "prev" as const },
            { c: next, dir: "next" as const },
          ].map(({ c, dir }) => (
            <Link
              key={dir}
              href={path(lang, `/${c.slug}`)}
              className={`group flex min-w-0 flex-[1_1_400px] flex-col gap-2 border-t border-ink pb-2 pt-5 ${
                dir === "next" ? "items-end text-right" : ""
              }`}
            >
              <span className="eyebrow inline-flex items-center gap-2">
                {dir === "prev" && (
                  <ArrowLeft className="text-accent transition-transform duration-300 ease-organic group-hover:-translate-x-1 motion-reduce:transition-none" />
                )}
                {ui.caseStudy[dir]}
                {dir === "next" && (
                  <ArrowRight className="text-accent transition-transform duration-300 ease-organic group-hover:translate-x-1 motion-reduce:transition-none" />
                )}
              </span>
              <span className="display max-w-[22ch] text-2xl leading-[1.1] decoration-accent decoration-2 underline-offset-4 group-hover:underline">
                {c.title}
              </span>
              <span className="text-sm text-ink-2">{c.eyebrow}</span>
            </Link>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-mist pt-8">
          <p className="poster text-[clamp(2.25rem,1.5rem+2vw,3.5rem)]">
            <Question text={ui.caseStudy.ctaTitle} />
          </p>
          <a href={mailto(lang)} className="btn btn-primary">
            <Mail />
            {ui.caseStudy.cta}
          </a>
        </div>
      </section>
    </>
  );
}
