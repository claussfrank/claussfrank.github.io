import SiteShell, { siteMetadata, siteViewport } from "@/components/SiteShell";
import "../globals.css";

// Layout raíz de la versión en INGLÉS: <html lang="en">
export const metadata = siteMetadata("en");
export const viewport = siteViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
