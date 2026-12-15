import { staticMetadata, absoluteUrl, localizePath } from "@/lib/seo";
import { collectionSchema } from "@/lib/schema";
import { content } from "@/data/ista/content";
import JsonLd from "@/components/seo/JsonLd";
import { SERVICE_SLUGS, ServicesOverviewPage } from "@/components/ista/ServicePages";

export default function Services() {
  const collection = content.en.servicesOverview;
  return (
    <>
      <JsonLd
        data={collectionSchema({
          locale: "en",
          path: "/services",
          name: "ISTA engineering services",
          description:
            "Architecture, structural design, mechanical and electrical systems, seismic retrofit, BIM and construction management.",
          items: collection.departments.map((department, index) => ({
            name: department.title.replace(/\n/g, " "),
            url: absoluteUrl(localizePath("en", `/services/${SERVICE_SLUGS[index] ?? SERVICE_SLUGS[0]}`)),
          })),
        })}
      />
      <ServicesOverviewPage locale="en" />
    </>
  );
}

export const metadata = staticMetadata("en", "/services");
