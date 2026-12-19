import CaseStudy from "@/components/CaseStudy";
import { pageMeta } from "@/content/meta";
import { getCases } from "@/content/site";

export const metadata = pageMeta("en", "tienda-novartis");

export default function Page() {
  return <CaseStudy lang="en" data={getCases("en")["tienda-novartis"]} />;
}
