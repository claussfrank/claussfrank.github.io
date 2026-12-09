import CaseStudy from "@/components/CaseStudy";
import { pageMeta } from "@/content/meta";
import { getCases } from "@/content/site";

export const metadata = pageMeta("en", "autocobro");

export default function Page() {
  return <CaseStudy lang="en" data={getCases("en")["autocobro"]} />;
}
