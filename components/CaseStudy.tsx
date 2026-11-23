import Link from "next/link";
import { neighbors, type Block, type CaseStudy as Case } from "@/content/cases";
import { contact } from "@/content/home";
import { ArrowLeft, ArrowRight, Mail } from "./Icons";
import { Branch, Underline } from "./Strokes";
import { Dotted, MediaSlot, Rich, StatBlock, Tags } from "./ui";

function Blocks({ blocks }: { blocks: Block[] }) {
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
                  <MediaSlot key={m.src} media={m} />
                ))}
              </div>
            );
          case "note":
            return (
              <p key={i} className="reveal mt-6 max-w-[68ch] border-l-2 border-accent pl-4 text-base italic text-ink-2">
                {b.text}
              </p>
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

export default function CaseStudy({ data }: { data: Case }) {
  const { prev, next } = neighbors(data.slug);

  return (
    <>
      {/* Encabezado del caso */}
      <section className="relative overflow-hidden pt-28 md:pt-36" aria-labelledby="titulo-caso">
        <Branch className="parallax draw draw-scroll pointer-events-none absolute -right-6 top-20 hidden h-80 w-40 lg:block" />
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
          <nav aria-label="Migas de pan" className="mb-10">
            <ol className="eyebrow flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="link-inline normal-case tracking-normal">Inicio</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#proyectos" className="link-inline normal-case tracking-normal">Proyectos</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="normal-case tracking-normal text-ink">
                {data.title}
              </li>
            </ol>
          </nav>

          <p className="eyebrow reveal mb-5">{data.eyebrow}</p>
          <h1 id="titulo-caso" className="display h1-case reveal max-w-[18ch]">
            <Dotted text={data.title} />
          </h1>
          <Underline className="draw reveal mt-4 h-5 w-48 md:w-72" />

          {/* Ficha rápida: bento de datos */}
          <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
            <div className="card reveal flex flex-col gap-6 p-6 md:p-8">
              <h2 className="eyebrow">Ficha rápida</h2>
              <dl className="grid gap-5">
                {data.facts.map((f) => (
                  <div key={f.label} className="grid gap-1 border-b border-line pb-4 last:border-0 last:pb-0">
                    <dt className="eyebrow text-[0.72rem]">{f.label}</dt>
                    <dd className="text-base">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <Tags tags={data.tags} />
            </div>
            <MediaSlot media={data.cover} className="[&_.media-slot]:flex-1 [&_.media-slot]:min-h-64 [&_.media-slot]:aspect-auto!" />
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
              className="grid gap-6 border-t border-mist py-16 md:grid-cols-[minmax(10rem,16rem)_1fr] md:gap-12 md:py-24 first:mt-20"
            >
              <div className="md:sticky md:top-28 md:self-start">
                <p className="eyebrow mb-3 text-accent" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 id={`h-${s.id}`} className="display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)]">
                  <Dotted text={s.title} />
                </h2>
              </div>
              <div className={isLesson ? "card reveal relative p-7 md:p-10" : ""}>
                {isLesson && (
                  <span
                    aria-hidden="true"
                    className="display absolute -top-6 left-6 inline-block -rotate-6 text-6xl leading-none text-accent"
                  >
                    “
                  </span>
                )}
                <div className={isLesson ? "[&_p]:text-[clamp(1.2rem,1.1rem+0.5vw,1.4rem)] [&_p]:leading-[1.55] [&_p]:text-ink" : ""}>
                  <Blocks blocks={s.blocks} />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Otros proyectos + CTA */}
      <section aria-labelledby="otros" className="mx-auto max-w-[1240px] px-4 pb-24 sm:px-6 lg:px-10">
        <h2 id="otros" className="eyebrow mb-6 border-t border-mist pt-10">
          Otros proyectos
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { c: prev, dir: "Anterior", Icon: ArrowLeft },
            { c: next, dir: "Siguiente", Icon: ArrowRight },
          ].map(({ c, dir, Icon }) => (
            <article key={dir} className={`card card-link reveal relative flex flex-col gap-3 p-6 md:p-8 ${dir === "Siguiente" ? "md:items-end md:text-right" : ""}`}>
              <p className="eyebrow flex items-center gap-2">
                {dir === "Anterior" && <Icon className="arrow" />}
                {dir}
                {dir === "Siguiente" && <Icon className="arrow" />}
              </p>
              <h3 className="display h3">
                <Link href={`/${c.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
                  {c.title}
                </Link>
              </h3>
              <p className="text-base text-ink-2">{c.eyebrow}</p>
            </article>
          ))}
        </div>

        <div className="card reveal mt-4 flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <p className="display text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)]">
            ¿Te gustó lo que viste<span className="dot">?</span>
          </p>
          <a href={contact.mailto} className="btn btn-primary">
            <Mail />
            Escríbeme
          </a>
        </div>
      </section>
    </>
  );
}
