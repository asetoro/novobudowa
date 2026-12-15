import fs from "node:fs";
import path from "node:path";

const write = (p, s) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, s, "utf8");
  console.log("+", p);
};

const SHORTS = ["dasi-villa", "hartouni-interior", "karimi-residence", "mahmoudi-villa"];
const ARTICLES = [
  "government-can-regulate-property-pricing",
  "architecture-with-modern-technology",
  "feng-shui",
];

for (const locale of ["en", "fa"]) {
  const root = locale === "en" ? "src/app/(en)" : "src/app/(fa)/fa";
  const loc = `"${locale}"`;

  write(
    `${root}/projects/page.tsx`,
    `import { ProjectsPage } from "@/components/ista/ProjectPages";

export const metadata = { title: ${locale === "en" ? '"Projects"' : '"پروژه‌ها"'} };

export default function Projects() {
  return <ProjectsPage locale=${loc} />;
}
`,
  );

  write(
    `${root}/projects/tosee-va-omran/page.tsx`,
    `import { ProjectCasePage } from "@/components/ista/ProjectPages";

export const metadata = { title: ${locale === "en" ? '"Tose\'e va Omran Headquarters"' : '"پروژهٔ توسعه و عمران"'} };

export default function ProjectCase() {
  return <ProjectCasePage locale=${loc} />;
}
`,
  );

  write(
    `${root}/projects/[slug]/page.tsx`,
    `import { notFound } from "next/navigation";
import { content } from "@/data/ista/content";
import { ProjectShortPage } from "@/components/ista/ProjectPages";

const SLUGS = [${SHORTS.map((s) => `"${s}"`).join(", ")}] as const;
type Slug = (typeof SLUGS)[number];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(SLUGS as readonly string[]).includes(slug)) return {};
  return { title: content.${locale}.projectShorts[slug as Slug].title.split("\\n")[0] };
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(SLUGS as readonly string[]).includes(slug)) notFound();
  return <ProjectShortPage locale=${loc} slug={slug as Slug} />;
}
`,
  );

  write(
    `${root}/our-work/page.tsx`,
    `import { OurWorkPage } from "@/components/ista/ProjectPages";

export const metadata = { title: ${locale === "en" ? '"Our work"' : '"نمونه‌کارها"'} };

export default function OurWork() {
  return <OurWorkPage locale=${loc} />;
}
`,
  );

  write(
    `${root}/tools/page.tsx`,
    `import { ToolsPage } from "@/components/ista/InfoPages";

export const metadata = { title: ${locale === "en" ? '"Tools"' : '"ابزارها"'} };

export default function Tools() {
  return <ToolsPage locale=${loc} />;
}
`,
  );

  write(
    `${root}/credentials/page.tsx`,
    `import { CredentialsPage } from "@/components/ista/InfoPages";

export const metadata = { title: ${locale === "en" ? '"Credentials"' : '"اعتبارنامه‌ها"'} };

export default function Credentials() {
  return <CredentialsPage locale=${loc} />;
}
`,
  );

  write(
    `${root}/journal/page.tsx`,
    `import { JournalPage } from "@/components/ista/InfoPages";

export const metadata = { title: ${locale === "en" ? '"Journal"' : '"ژورنال"'} };

export default function Journal() {
  return <JournalPage locale=${loc} />;
}
`,
  );

  write(
    `${root}/journal/[slug]/page.tsx`,
    `import { notFound } from "next/navigation";
import { content } from "@/data/ista/content";
import { ArticlePage } from "@/components/ista/InfoPages";

const SLUGS = [${ARTICLES.map((s) => `"${s}"`).join(", ")}] as const;
type Slug = (typeof SLUGS)[number];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(SLUGS as readonly string[]).includes(slug)) return {};
  return { title: content.${locale}.articles[slug as Slug].title.split("\\n")[0] };
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!(SLUGS as readonly string[]).includes(slug)) notFound();
  return <ArticlePage locale=${loc} slug={slug as Slug} />;
}
`,
  );

  write(
    `${root}/faq/page.tsx`,
    `import { FaqPage } from "@/components/ista/InfoPages";

export const metadata = { title: ${locale === "en" ? '"FAQ"' : '"پرسش‌های متداول"'} };

export default function Faq() {
  return <FaqPage locale=${loc} />;
}
`,
  );

  write(
    `${root}/contact/page.tsx`,
    `import ContactPage from "@/components/ista/ContactPage";

export const metadata = { title: ${locale === "en" ? '"Contact"' : '"تماس"'} };

export default function Contact() {
  return <ContactPage locale=${loc} />;
}
`,
  );

  write(
    `${root}/privacy/page.tsx`,
    `import { PrivacyPage } from "@/components/ista/InfoPages";

export const metadata = { title: ${locale === "en" ? '"Privacy"' : '"حریم خصوصی"'} };

export default function Privacy() {
  return <PrivacyPage locale=${loc} />;
}
`,
  );
}
