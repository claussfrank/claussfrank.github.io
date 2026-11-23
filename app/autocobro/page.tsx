import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";
import { cases } from "@/content/cases";

const data = cases["autocobro"];

export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  alternates: { canonical: "/autocobro.html" },
  openGraph: { title: data.title, description: data.description, url: "/autocobro.html" },
};

export default function Page() {
  return <CaseStudy data={data} />;
}
