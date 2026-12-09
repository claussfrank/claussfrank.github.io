import SiteShell, { siteMetadata, siteViewport } from "@/components/SiteShell";
import "../globals.css";

// Layout raíz de la versión en ESPAÑOL: <html lang="es">
export const metadata = siteMetadata("es");
export const viewport = siteViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="es">{children}</SiteShell>;
}
