import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[1240px] flex-col justify-center gap-6 px-4 pt-24 sm:px-6 lg:px-10">
      <p className="eyebrow">Error 404</p>
      <h1 className="display h1-case max-w-[16ch]">
        Este sendero no lleva a ningún lado<span className="dot">.</span>
      </h1>
      <p lang="en" className="text-ink-2">This trail doesn’t lead anywhere.</p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Link href="/" className="btn btn-primary">Volver al inicio</Link>
        <Link href="/#proyectos" className="btn btn-secondary">Ver proyectos</Link>
      </div>
    </section>
  );
}
