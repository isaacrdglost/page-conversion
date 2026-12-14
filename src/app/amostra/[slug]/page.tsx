import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { amostras } from "@/config/amostras";
import { SiteTemplate } from "@/components/site-template";

export function generateStaticParams(): { slug: string }[] {
  return Object.keys(amostras).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const config = amostras[slug];
  if (!config) return {};
  return {
    title: config.seo.title,
    description: config.seo.description,
    robots: { index: false, follow: false },
    openGraph: { title: config.seo.title, description: config.seo.description, type: "website" },
  };
}

export default async function AmostraPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const config = amostras[slug];
  if (!config) notFound();
  return <SiteTemplate config={config} year={new Date().getFullYear()} demo={false} />;
}
