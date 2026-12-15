import { staticMetadata, absoluteUrl, localizePath } from "@/lib/seo";
import { collectionSchema } from "@/lib/schema";
import { content } from "@/data/ista/content";
import JsonLd from "@/components/seo/JsonLd";
import { SERVICE_SLUGS, ServicesOverviewPage } from "@/components/ista/ServicePages";

export default function Services() {
  const collection = content.fa.servicesOverview;
  return (
    <>
      <JsonLd
        data={collectionSchema({
          locale: "fa",
          path: "/services",
          name: "خدمات مهندسی ایستا",
          description:
            "معماری، طراحی سازه، تأسیسات مکانیکی و برقی، بهسازی لرزه‌ای، BIM و مدیریت ساخت.",
          items: collection.departments.map((department, index) => ({
            name: department.title.replace(/\n/g, " "),
            url: absoluteUrl(localizePath("fa", `/services/${SERVICE_SLUGS[index] ?? SERVICE_SLUGS[0]}`)),
          })),
        })}
      />
      <ServicesOverviewPage locale="fa" />
    </>
  );
}

export const metadata = staticMetadata("fa", "/services");
