import { notFound } from "next/navigation";
import { content } from "@/data/ista/content";
import { cleanTitle, pageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import { SERVICE_SLUGS, ServiceDetailPage, type ServiceSlug } from "@/components/ista/ServicePages";

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(SERVICE_SLUGS as readonly string[]).includes(slug)) return {};
  const page = content.en.servicePages[slug as ServiceSlug];
  return pageMetadata({
    locale: "en",
    path: `/services/${slug}`,
    title: cleanTitle(page.title),
    description: page.lead,
    keywords: [page.word, "engineering service", "Tehran", "architecture", "structure", "MEP"],
  });
}

export default async function Service({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(SERVICE_SLUGS as readonly string[]).includes(slug)) notFound();
  const page = content.en.servicePages[slug as ServiceSlug];
  return (
    <>
      <JsonLd
        data={serviceSchema({
          locale: "en",
          slug,
          title: cleanTitle(page.title),
          description: page.lead,
        })}
      />
      <ServiceDetailPage locale="en" slug={slug as ServiceSlug} />
    </>
  );
}
