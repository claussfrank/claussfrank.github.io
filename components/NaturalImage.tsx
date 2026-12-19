import Image from "next/image";
import sizes from "@/content/image-sizes.json";

const known: Record<string, number[]> = sizes;

/** true si la imagen ya está en public/ (la anota scripts/imagenes.mjs): se muestra sola, sin marcarla en el contenido */
export const hasImage = (src: string) => src in known;

/**
 * Imagen a 100 % del ancho de su contenedor y con su propio alto (sin recortar).
 * Ancho y alto reales salen de content/image-sizes.json (npm run medidas): así el
 * navegador reserva el espacio exacto y la página no brinca al cargar.
 * Si la imagen aún no está medida, se muestra igual, solo sin el espacio reservado.
 */
export function NaturalImage({
  src,
  alt,
  sizes: sizesAttr = "(min-width: 1024px) 860px, 100vw",
  className = "",
}: {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
}) {
  const [width, height] = known[src] ?? [1600, 900];
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizesAttr}
      className={`block h-auto w-full ${className}`}
    />
  );
}
