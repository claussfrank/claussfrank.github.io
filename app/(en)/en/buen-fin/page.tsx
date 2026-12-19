import CaseStudy from "@/components/CaseStudy";
import { pageMeta } from "@/content/meta";
import { getCases } from "@/content/site";

export const metadata = pageMeta("en", "buen-fin");

export default function Page() {
  return <CaseStudy lang="en" data={getCases("en")["buen-fin"]} />;
}
