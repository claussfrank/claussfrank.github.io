import Link from "next/link";
import Image from "next/image";
import { contact, getCases, getHome, mailto } from "@/content/site";
import { caseOrder, type Lang } from "@/content/types";
import { t } from "@/content/ui";
import { ArrowRight, Mail, Phone } from "./Icons";
import LangRedirect from "./LangRedirect";
import { SkillsCarousel } from "./SkillsCarousel";
import { Moon } from "./Strokes";
import { Dotted, MediaSlot, ProjectRow, Question, SectionHeading, SectionMarker, SkillItem } from "./ui";

const shell = "mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10";
// Número total de secciones para el folio de los marcadores ("02 / 04")
const TOTAL = "04";

/**
 * Home de cualquiera de los dos idiomas (app/(es)/page.tsx y app/(en)/en/page.tsx).
 * Ritmo de color por sección (estilo cartel): crema → crema → carbón → arena → ciruela.
 */
export default function HomePage({ lang }: { lang: Lang }) {
  const { hero, about, projects, lab, skills, closing } = getHome(lang);
  const cases = getCases(lang);
  const ui = t(lang);
  const labels = ui.nav.items;
  const [leadBefore, leadAfter] = about.lead.split("Clau");

  return (
    <>
      <LangRedirect lang={lang} />
      {/* ── 1. Inicio ──────────────────────────────────────────── */}
      <section id="inicio" aria-labelledby="titulo-inicio" className="relative flex min-h-[min(92svh,980px)] flex-col pt-24">
        {/* Cabecera índice de portada editorial: "PORTAFOLIO UX/UI ······ 2026" */}
        <div className={`${shell} w-full`}>
          <p className="marker eyebrow">
            <span>{ui.hero.index}</span>
            <span className="text-accent">{ui.hero.year}</span>
          </p>
        </div>
        <div className={`${shell} grid w-full flex-1 items-center gap-10 py-10 md:grid-cols-[1.35fr_1fr]`}>
          <div>
            <h1 id="titulo-inicio" className="poster t-mega reveal">
              <span className="block">Claudia</span>
              Franco
              <span className="dot" aria-hidden="true">
                .
              </span>
            </h1>
            {/* Frase de presentación (borrador) + botón a Proyectos */}
            <p className="reveal mt-7 max-w-[30ch] text-2xl font-semibold leading-[1.3] tracking-[-0.01em]">{hero.tagline}</p>
            <a href="#proyectos" className="btn btn-primary reveal mt-7">
              {hero.cta}
              <ArrowRight />
            </a>
          </div>
          <div className="reveal relative mx-auto w-full max-w-sm md:max-w-none" style={{ "--reveal-delay": "150ms" } as React.CSSProperties}>
            {/* Ilustración de la luna (línea fina; placeholder hasta la ilustración final) */}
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

      {/* ── 2. Acerca de mí ─────────────────────────────────────── */}
      <section id="acercaDeMi" aria-labelledby="titulo-acerca" className="pb-20 pt-16 md:pb-28 md:pt-20">
        <div className={shell}>
          <SectionMarker index="01" label={labels.acercaDeMi} total={TOTAL} />
          <SectionHeading id="titulo-acerca" title={about.title} srOnly />
          {/* Ficha ejecutiva: retrato 4:5 a la izquierda + texto en columna limpia */}
          <div className="mt-12 flex flex-wrap items-start gap-12 md:mt-16">
            <figure className="reveal relative aspect-[4/5] w-full min-w-0 max-w-[380px] flex-[0_1_380px] overflow-hidden rounded-[var(--radius-card)] bg-surface">
              <Image src="/img/fotos/about/retrato.jpg" alt={about.portraitAlt} fill sizes="(min-width: 768px) 380px, 100vw" className="object-cover" />
            </figure>
            <div className="min-w-0 max-w-[68ch] flex-[1_1_520px]">
              {/* Entrada destacada; "Clau" en ciruela como firma */}
              <p className="reveal mb-6 text-2xl font-semibold leading-[1.35] tracking-[-0.01em]">
                {leadBefore}
                <span className="text-accent">Clau</span>
                {leadAfter}
              </p>
              <p className="reveal mb-5">{about.leadNext}</p>
              {about.expedition.map((p) => (
                <p key={p} className="reveal mb-5 text-ink-2">
                  {p}
                </p>
              ))}
              <p className="reveal text-ink-2">
                {about.closingBefore}
                <a href="#proyectos" className="link-inline font-semibold text-accent">
                  {about.closingLink}
                </a>
                {about.closingAfter}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Proyectos: sección oscura, título + intro y lista numerada a lo ancho ── */}
      <section id="proyectos" aria-labelledby="titulo-proyectos" className="theme-ink py-20 md:py-28">
        <div className={shell}>
          <SectionMarker index="02" label={labels.proyectos} total={TOTAL} />
          {/* Título monumental a lo ancho + folio "(04)": la única pieza en Anton de la sección */}
          <h2 id="titulo-proyectos" className="poster t-lineup reveal mt-10 md:mt-14">
            {projects.title}
            <span className="dot" aria-hidden="true">.</span>
            <sup className="eyebrow ml-2 align-top text-[clamp(0.875rem,0.6rem+0.8vw,1.25rem)] md:ml-4" aria-hidden="true">
              <span className="text-accent">({String(caseOrder.length).padStart(2, "0")})</span>
            </sup>
          </h2>
          <div className="mt-8 grid lg:grid-cols-12">
            <p className="reveal max-w-[52ch] text-ink-2 lg:col-span-6 lg:col-start-7">{projects.intro}</p>
          </div>
          <ol className="mt-16 border-b border-line">
            {caseOrder.map((slug, i) => (
              <ProjectRow key={slug} data={cases[slug]} lang={lang} index={i} />
            ))}
          </ol>
        </div>
      </section>

      {/* ── Explorando IA aplicada: tarjeta única, proyecto personal (fuera de los casos de cliente) ── */}
      <section id="ia" aria-labelledby="titulo-lab" className={`${shell} py-24 md:py-30`}>
        {/* Toda la tarjeta lleva al proyecto (como las filas de Proyectos): el enlace se extiende con after:inset-0 */}
        <div className="group reveal relative flex flex-wrap items-center gap-x-12 gap-y-8 rounded-[var(--radius-card)] bg-surface p-6 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent md:p-10">
          <div className="min-w-0 flex-[1_1_480px]">
            <p className="eyebrow mb-3">
              <span className="text-accent">{lab.label}</span>
            </p>
            <h2 id="titulo-lab" className="display mb-3 text-[1.875rem] leading-[1.1]">
              <Dotted text={lab.title} />
            </h2>
            <p className="text-base text-ink-2">{lab.text}</p>
            {lab.link && (
              <Link href={lab.link.href} className="eyebrow mt-5 inline-flex min-h-11 items-center gap-2 text-ink outline-none after:absolute after:inset-0 after:rounded-[var(--radius-card)] group-hover:text-accent">
                {lab.link.label}
                <ArrowRight className="text-accent transition-transform duration-300 ease-organic group-hover:translate-x-1 motion-reduce:transition-none" />
              </Link>
            )}
          </div>
          {/* --c-surface local = crema: el recuadro pendiente se distingue sobre la tarjeta arena */}
          <MediaSlot
            media={lab.media}
            lang={lang}
            fit="contain"
            reveal={false}
            caption={false}
            className="pointer-events-none w-full min-w-0 max-w-[380px] flex-[0_1_380px] [--c-surface:var(--c-bg)] [&_.media-frame]:rounded-2xl"
          />
        </div>
      </section>

      {/* ── 4. Habilidades Blandas: sección arena, fichas separadas por línea ── */}
      <section
        id="habilidades"
        aria-labelledby="titulo-habilidades"
        className="theme-sand relative overflow-hidden py-20 md:py-28"
      >
        <div className={shell}>
          <SectionMarker index="03" label={labels.habilidades} total={TOTAL} />
          <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <h2 id="titulo-habilidades" className="poster t-section reveal">
              {skills.title}
              <span className="dot" aria-hidden="true">.</span>
            </h2>
            <p className="reveal max-w-[52ch] text-ink-2">{skills.intro}</p>
          </div>
          <div className="mt-16">
            <SkillsCarousel
              label={skills.title}
              names={skills.items.map((s) => s.title)}
              prevLabel={ui.skills.prev}
              nextLabel={ui.skills.next}
              ofWord={ui.screens.of}
              carouselWord={ui.screens.carousel}
              slideRole={ui.screens.slide}
            >
              {skills.items.map((s, i) => (
                <SkillItem key={s.title} {...s} index={i} />
              ))}
            </SkillsCarousel>
          </div>
        </div>
      </section>

      {/* ── 5. Cierre: sección ciruela ─────────────────────────── */}
      <section id="cierre" aria-labelledby="titulo-cierre" className="theme-plum py-20 md:py-28">
        <div className={shell}>
          <SectionMarker index="04" label={labels.cierre} total={TOTAL} />
          <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <h2 id="titulo-cierre" className="poster t-section reveal">
              <Question text={closing.title} />
            </h2>
            <div className="reveal flex flex-col gap-8">
              <p className="text-ink">{closing.text}</p>
              <div className="flex flex-wrap gap-3">
                <a href={mailto(lang)} className="btn btn-primary">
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
      </section>
    </>
  );
}
