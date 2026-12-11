import CaseStudy from "@/components/CaseStudy";
import { pageMeta } from "@/content/meta";
import { getCases } from "@/content/site";

// Proyecto personal (fuera de la numeración de casos de cliente)
export const metadata = pageMeta("es", "cotizador-ia");

export default function Page() {
  return <CaseStudy lang="es" data={getCases("es")["cotizador-ia"]} />;
}
