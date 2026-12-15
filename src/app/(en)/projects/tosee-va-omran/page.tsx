import { staticMetadata } from "@/lib/seo";
import { projectSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import { ProjectCasePage } from "@/components/ista/ProjectPages";

export default function ProjectCase() {
  return (
    <>
      <JsonLd
        data={projectSchema({
          locale: "en",
          slug: "tosee-va-omran",
          title: "Tose'e va Omran Headquarters",
          description:
            "Case study: Tose'e va Omran headquarters in Tehran — architecture, structure, MEP and construction management by ISTA for a 12,500 m² office building.",
        })}
      />
      <ProjectCasePage locale="en" />
    </>
  );
}

export const metadata = staticMetadata("en", "/projects/tosee-va-omran");
