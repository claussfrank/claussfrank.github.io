import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";
import { cases } from "@/content/cases";

const data = cases["remesas"];

export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  alternates: { canonical: "/remesas.html" },
  openGraph: { title: data.title, description: data.description, url: "/remesas.html" },
};

export default function Page() {
  return <CaseStudy data={data} />;
}
