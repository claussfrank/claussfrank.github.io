import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";
import { cases } from "@/content/cases";

const data = cases["tienda-novartis"];

export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  alternates: { canonical: "/tienda-novartis.html" },
  openGraph: { title: data.title, description: data.description, url: "/tienda-novartis.html" },
};

export default function Page() {
  return <CaseStudy data={data} />;
}
