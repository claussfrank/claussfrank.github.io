import CaseStudy from "@/components/CaseStudy";
import { pageMeta } from "@/content/meta";
import { getCases } from "@/content/site";

export const metadata = pageMeta("es", "buen-fin");

export default function Page() {
  return <CaseStudy lang="es" data={getCases("es")["buen-fin"]} />;
}
