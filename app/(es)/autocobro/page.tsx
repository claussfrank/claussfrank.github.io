import CaseStudy from "@/components/CaseStudy";
import { pageMeta } from "@/content/meta";
import { getCases } from "@/content/site";

export const metadata = pageMeta("es", "autocobro");

export default function Page() {
  return <CaseStudy lang="es" data={getCases("es")["autocobro"]} />;
}
