import { caseOrder, cases } from "@/content/cases";
import { contact, home } from "@/content/home";
import { Mail, Phone } from "@/components/Icons";
import { Branch, Moon, Oval, Underline } from "@/components/Strokes";
import Image from "next/image";
import { CaseCard, SectionHeading, SkillCard } from "@/components/ui";

const shell = "mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10";

// Grilla humana: módulos de tamaños distintos en lugar de columnas idénticas
// Cada tarjeta: columnas que ocupa + medida de exportación de su imagen/video (al doble, para Retina)
const projectLayout = [
  { span: "md:col-span-7", size: "1300 × 800 px" },
  { span: "md:col-span-5", size: "900 × 800 px" },
  { span: "md:col-span-5", size: "900 × 800 px" },
  { span: "md:col-span-7", size: "1300 × 800 px" },
];
const skillSpans = ["lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-5", "lg:col-span-7"];

export default function Home() {
  const { hero, about, projects, skills, closing } = home;
  const [leadBefore, leadAfter] = about.lead.split("Clau");

  return (
    <>
      {/* ── 1. Inicio ──────────────────────────────────────────── */}
      <section id="inicio" aria-labelledby="titulo-inicio" className="relative flex min-h-[min(92svh,980px)] flex-col pt-24">
        <div className={`${shell} grid flex-1 items-center gap-10 py-10 md:grid-cols-[1.35fr_1fr]`}>
          <div>
            <h1 id="titulo-inicio" className="display h1-hero reveal">
              <span className="block">Claudia</span>
              <span className="relative inline-block">
                Franco
                <Underline className="draw absolute -bottom-3 left-0 h-5 w-full md:-bottom-5" />
              </span>
              <span className="dot inline-block origin-bottom-left -rotate-12" aria-hidden="true">
                .
              </span>
            </h1>
          </div>
          <div className="reveal relative mx-auto w-full max-w-sm md:max-w-none" style={{ "--reveal-delay": "150ms" } as React.CSSProperties}>
            {/* Placeholder de la ilustración de la luna */}
            <Moon className="draw w-full" />
          </div>
        </div>

        {/* Subtítulo como fila de la grilla: divisores de 1px en Gris Niebla */}
        <div className="border-y border-mist">
          <p className={`${shell} grid sm:grid-cols-3`}>
            {hero.roles.map((r, i) => (
              <span
                key={r}
                className="eyebrow flex min-h-16 items-center gap-3 border-mist py-4 text-ink sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0"
              >
                <span className="text-accent" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {r}
                {i < hero.roles.length - 1 && <span className="sr-only"> |</span>}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* ── 2. Acerca de mí (bitácora bento) ───────────────────── */}
      <section id="acercaDeMi" aria-labelledby="titulo-acerca" className="py-20 md:py-28">
        <div className={shell}>
          <SectionHeading id="titulo-acerca" title={about.title} srOnly />
          <div className="grid gap-12 md:grid-cols-12 md:gap-16">
            {/* Columna de texto: párrafos sueltos, sin tarjetas, todos con el mismo tamaño y estilo */}
            <div className="flex max-w-[68ch] flex-col gap-8 md:col-span-7">
              <p className="reveal text-ink">
                {leadBefore}
                <span className="relative inline-block">
                  Clau
                  <Oval className="draw pointer-events-none absolute -inset-x-3 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.5rem)]" />
                </span>
                {leadAfter}
              </p>
              <p className="reveal text-ink">{about.expedition}</p>
              {/* Tercer párrafo: fila propia a lo ancho de las 12 columnas */}
              <p className="reveal text-ink md:col-span-7">
                {about.closingBefore}
                <a href="#proyectos" className="link-inline">
                  {about.closingLink}
                </a>
                {about.closingAfter}
                <span aria-hidden="true" className="display ml-2 text-accent">↓</span>
              </p>


            </div>

            {/* Retrato: se queda fijo mientras se lee el texto en escritorio */}
            <figure className="reveal md:sticky md:top-28 md:col-span-5 md:self-start">
              <Image
                src="/assets/img/about/retrato.jpg"
                alt="Claudia Franco sonriendo, con lentes y chamarra color crema, sentada en un vagón del metro."
                width={1200}
                height={1607}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="h-auto w-full rounded-[var(--radius-card)] object-cover"
              />
            </figure>


          </div>
        </div>
      </section>

      {/* ── 3. Proyectos ──────────────────────────────────────── */}
      <section id="proyectos" aria-labelledby="titulo-proyectos" className="border-t border-mist py-20 md:py-28">
        <div className={shell}>
          <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end md:gap-16">
            <SectionHeading index="01" id="titulo-proyectos" title={projects.title} />
            <p className="reveal mb-10 max-w-[60ch] text-ink-2 md:mb-14">{projects.intro}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-12">
            {caseOrder.map((slug, i) => (
              <div key={slug} className={projectLayout[i].span}>
                <CaseCard data={cases[slug]} index={i} mediaSize={projectLayout[i].size} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Habilidades Blandas ────────────────────────────── */}
      <section
        id="habilidades"
        aria-labelledby="titulo-habilidades"
        className="relative overflow-hidden border-t border-mist py-20 md:py-28"
      >
        <Branch className="parallax draw draw-scroll pointer-events-none absolute -left-10 top-24 hidden h-96 w-48 xl:block" />
        <div className={shell}>
          <div className="grid gap-6 md:grid-cols-[1fr_1.2fr] md:items-end md:gap-16">
            <SectionHeading index="02" id="titulo-habilidades" title={skills.title} />
            <p className="reveal mb-10 max-w-[60ch] text-ink-2 md:mb-14">{skills.intro}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
            {skills.items.map((s, i) => (
              <SkillCard
                key={s.title}
                {...s}
                index={i}
                className={`${skillSpans[i]} ${i === 4 ? "md:col-span-2" : ""}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Cierre ─────────────────────────────────────────── */}
      <section id="cierre" aria-labelledby="titulo-cierre" className="pb-20 md:pb-28">
        <div className={shell}>
          <div className="card reveal relative overflow-hidden px-7 py-14 md:px-16 md:py-20">
            <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
              <div>
                <h2 id="titulo-cierre" className="display h2 max-w-[14ch]">
                  {closing.title}
                  <span className="dot ml-1 inline-block rotate-12">?</span>
                </h2>
                <Underline className="draw mt-4 h-5 w-56" />
              </div>
              <div className="flex flex-col gap-8">
                <p className="text-ink">{closing.text}</p>
                <div className="flex flex-wrap gap-3">
                  <a href={contact.mailto} className="btn btn-primary">
                    <Mail />
                    {closing.primary}
                  </a>
                  <a href={contact.tel} className="btn btn-secondary">
                    <Phone />
                    {closing.secondary}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
