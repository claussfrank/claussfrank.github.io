import HomePage from "@/components/HomePage";
import { pageMeta } from "@/content/meta";

export const metadata = pageMeta("en");

export default function Page() {
  return <HomePage lang="en" />;
}
