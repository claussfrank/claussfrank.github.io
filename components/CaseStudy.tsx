import Link from "next/link";
import { mailto, neighbors, path } from "@/content/site";
import type { Block, CaseStudy as Case, LegacyCase, Lang } from "@/content/types";
import { t, type UI } from "@/content/ui";
import { ArrowLeft, ArrowRight, Mail } from "./Icons";
import EditorialCase from "./case/EditorialCase";
import { ScreensCarousel } from "./ScreensCarousel";
import { Dotted, MediaSlot, Question, Rich, StatBlock, Tags } from "./ui";

function Blocks({ blocks, lang, ui }: { blocks: Block[]; lang: Lang; ui: UI }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i} className="reveal prose-case mt-5 first:mt-0">
                <Rich text={b.text} />
              </p>
            );
          case "h3":
            return (
              <h3 key={i} className="reveal display h3 mb-4 mt-12 first:mt-0">
                <Dotted text={b.text} />
              </h3>
            );
          case "stats":
            return <StatBlock key={i} items={b.items} caption={b.caption} />;
          case "media":
            return (
              <div key={i} className={`my-12 grid gap-6 ${b.items.length > 1 ? "md:grid-cols-2" : ""}`}>
                {b.items.map((m) => (
                  <MediaSlot key={m.src} media={m} lang={lang} />
                ))}
              </div>
            );
          case "note":
            return (
              <p key={i} className="reveal mt-6 max-w-[68ch] border-l-2 border-accent pl-4 text-base italic text-ink-2">
                {b.text}
              </p>
            );
          case "quote":
            return (
              <figure key={i} className="reveal mb-10 border-l-2 border-accent pl-6">
                <blockquote className="display text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] leading-snug text-ink">
                  <p>“{b.text}”</p>
                </blockquote>
                <figcaption className="eyebrow mt-3">{b.cite}</figcaption>
              </figure>
            );
          case "list":
            return (
              <ul key={i} className="reveal prose-case mt-5 grid gap-4 first:mt-0">
                {b.items.map((item) => (
                  <li key={item} className="relative pl-6">
                    <span aria-hidden="true" className="absolute left-0 top-[0.7em] size-1.5 rounded-full bg-accent" />
                    <Rich text={item} />
                  </li>
                ))}
              </ul>
            );
          case "screens":
            return (
              <ScreensCarousel
                key={i}
                label={b.label}
                names={b.items.map((s) => s.name)}
                prevLabel={ui.screens.prevLabel}
                nextLabel={ui.screens.nextLabel}
                slideWord={ui.screens.slideWord}
                ofWord={ui.screens.of}
                carouselWord={ui.screens.carousel}
                slideRole={ui.screens.slide}
              >
                {b.items.map((s, j) => (
                  <article key={s.name} className="card flex h-full flex-col overflow-hidden">
                    <div className="p-3">
                      <MediaSlot media={s.media} lang={lang} reveal={false} caption={false} />
                    </div>
                    <div className="grid gap-5 px-6 pb-7 pt-3 md:px-8">
                      <h4 className="display text-[1.35rem] leading-tight">
                        <span className="eyebrow mr-3 text-accent" aria-hidden="true">
                          {String(j + 1).padStart(2, "0")}
                        </span>
                        {s.name}
                      </h4>
                      <dl className="grid gap-5 md:grid-cols-2 md:gap-8">
                        <div className="grid content-start gap-1">
                          <dt className="eyebrow text-[0.72rem]">{ui.screens.problem}</dt>
                          <dd className="text-base text-ink-2">{s.asIs}</dd>
                        </div>
                        <div className="grid content-start gap-1">
                          <dt className="eyebrow text-[0.72rem]">{ui.screens.solution}</dt>
                          <dd className="text-base">{s.toBe}</dd>
                        </div>
                        <div className="grid gap-2 md:col-span-2">
                          <dt className="eyebrow text-[0.72rem]">{ui.screens.heuristics}</dt>
                          <dd>
                            <ul className="flex flex-wrap gap-2">
                              {s.heuristics.map((h) => (
                                <li key={h} className="tag tag-sage normal-case tracking-normal">
                                  {h}
                                </li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                ))}
              </ScreensCarousel>
            );
          case "timeline":
            return (
              <ol key={i} className="relative grid gap-6">
                {b.items.map((t, j) => (
                  <li
                    key={t.year}
                    className="card reveal grid gap-4 p-6 md:grid-cols-[9rem_1fr] md:gap-8 md:p-8"
                    style={{ "--reveal-delay": `${j * 80}ms` } as React.CSSProperties}
                  >
                    <p className="display text-[clamp(2rem,1.5rem+1.6vw,3rem)] leading-none">
                      {t.year}
                      <span className="dot" aria-hidden="true">.</span>
                    </p>
                    <div>
                      <h3 className="display h3 mb-3">{t.title}</h3>
                      <p className="prose-case text-ink">{t.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            );
        }
      })}
    </>
  );
}

/** Casos en formato editorial → plantilla nueva; el resto, la anterior (hasta migrarlos) */
export default function CaseStudy({ data, lang }: { data: Case; lang: Lang }) {
  return data.format === "editorial" ? <EditorialCase data={data} lang={lang} /> : <LegacyCaseStudy data={data} lang={lang} />;
}

function LegacyCaseStudy({ data, lang }: { data: LegacyCase; lang: Lang }) {
  const { prev, next } = neighbors(lang, data.slug);
  const ui = t(lang);
  const home = path(lang, "/");

  return (
    <>
      {/* Encabezado del caso */}
      <section className="relative overflow-hidden pt-28 md:pt-36" aria-labelledby="titulo-caso">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
          <nav aria-label={ui.caseStudy.breadcrumb} className="mb-10">
            <ol className="eyebrow flex flex-wrap items-center gap-2">
              <li>
                <Link href={home} className="link-inline normal-case tracking-normal">{ui.caseStudy.home}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`${home}#proyectos`} className="link-inline normal-case tracking-normal">{ui.caseStudy.projects}</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="normal-case tracking-normal text-ink">
                {data.title}
              </li>
            </ol>
          </nav>

          <p className="eyebrow reveal mb-5">{data.eyebrow}</p>
          <h1 id="titulo-caso" className="display h1-case reveal max-w-[24ch] text-balance">
            <Dotted text={data.title} />
          </h1>

          {/* Portada a lo ancho de las 12 columnas */}
          <MediaSlot media={data.cover} lang={lang} className="mt-12" />

          {/* Ficha rápida debajo: un dato por columna en escritorio */}
          <div className="card reveal mt-4 flex flex-col gap-6 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="eyebrow">{ui.caseStudy.facts}</h2>
              <Tags tags={data.tags} label={ui.caseStudy.tags} />
            </div>
            <dl className={`grid gap-5 sm:grid-cols-2 lg:gap-0 ${data.facts.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {data.facts.map((f) => (
                <div
                  key={f.label}
                  className="grid content-start gap-1 border-line max-lg:border-b max-lg:pb-4 max-lg:last:border-0 max-lg:last:pb-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0"
                >
                  <dt className="eyebrow text-[0.72rem]">{f.label}</dt>
                  <dd className="text-base">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Secciones del caso */}
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        {data.sections.map((s, i) => {
          const isLesson = s.id === "lo-que-aprendi";
          return (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`h-${s.id}`}
              className="grid gap-6 border-t border-mist py-16 md:grid-cols-[minmax(10rem,16rem)_minmax(0,1fr)] md:gap-12 md:py-24 first:mt-20"
            >
              <div className="md:sticky md:top-28 md:self-start">
                <p className="eyebrow mb-3 text-accent" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 id={`h-${s.id}`} className="display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)]">
                  <Dotted text={s.title} />
                </h2>
              </div>
              <div className={`min-w-0 ${isLesson ? "card reveal relative p-7 md:p-10" : ""}`}>
                {isLesson && (
                  <span
                    aria-hidden="true"
                    className="display absolute -top-6 left-6 inline-block -rotate-6 text-6xl leading-none text-accent"
                  >
                    “
                  </span>
                )}
                <div className={isLesson ? "[&_p]:text-[clamp(1.2rem,1.1rem+0.5vw,1.4rem)] [&_p]:leading-[1.55] [&_p]:text-ink" : ""}>
                  <Blocks blocks={s.blocks} lang={lang} ui={ui} />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Otros proyectos + CTA */}
      <section aria-labelledby="otros" className="mx-auto max-w-[1240px] px-4 pb-24 sm:px-6 lg:px-10">
        <h2 id="otros" className="eyebrow mb-6 border-t border-mist pt-10">
          {ui.caseStudy.more}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { c: prev, dir: "prev" as const, Icon: ArrowLeft },
            { c: next, dir: "next" as const, Icon: ArrowRight },
          ].map(({ c, dir, Icon }) => (
            <article key={dir} className={`card card-link reveal relative flex flex-col gap-3 p-6 md:p-8 ${dir === "next" ? "md:items-end md:text-right" : ""}`}>
              <p className="eyebrow flex items-center gap-2">
                {dir === "prev" && <Icon className="arrow" />}
                {ui.caseStudy[dir]}
                {dir === "next" && <Icon className="arrow" />}
              </p>
              <h3 className="display h3">
                <Link href={path(lang, `/${c.slug}`)} className="after:absolute after:inset-0 focus-visible:outline-none">
                  {c.title}
                </Link>
              </h3>
              <p className="text-base text-ink-2">{c.eyebrow}</p>
            </article>
          ))}
        </div>

        <div className="card reveal mt-4 flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <p className="display text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)]">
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
