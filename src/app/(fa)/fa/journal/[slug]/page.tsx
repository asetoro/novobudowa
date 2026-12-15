import { notFound } from "next/navigation";
import { content } from "@/data/ista/content";
import { ARTICLE_DATES, cleanTitle, pageMetadata } from "@/lib/seo";
import { articleSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import { ArticlePage } from "@/components/ista/InfoPages";

const SLUGS = ["government-can-regulate-property-pricing", "architecture-with-modern-technology", "feng-shui"] as const;
type Slug = (typeof SLUGS)[number];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(SLUGS as readonly string[]).includes(slug)) return {};
  const article = content.fa.articles[slug as Slug];
  return pageMetadata({
    locale: "fa",
    path: `/journal/${slug}`,
    title: cleanTitle(article.title),
    description: article.lead,
    type: "article",
    publishedTime: ARTICLE_DATES[slug as Slug],
    modifiedTime: ARTICLE_DATES[slug as Slug],
    keywords: ["معماری", "مهندسی", "نشریه", "مقاله", "گفت‌وگو"],
    authors: ["ایستا مهرازان ماندگار"],
  });
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(SLUGS as readonly string[]).includes(slug)) notFound();
  const article = content.fa.articles[slug as Slug];
  return (
    <>
      <JsonLd
        data={articleSchema({
          locale: "fa",
          slug,
          title: cleanTitle(article.title),
          description: article.lead,
          datePublished: ARTICLE_DATES[slug as Slug],
          dateModified: ARTICLE_DATES[slug as Slug],
        })}
      />
      <ArticlePage locale="fa" slug={slug as Slug} />
    </>
  );
}
