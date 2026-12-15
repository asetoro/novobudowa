import { staticMetadata } from "@/lib/seo";
import { projectSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import { ProjectCasePage } from "@/components/ista/ProjectPages";

export default function ProjectCase() {
  return (
    <>
      <JsonLd
        data={projectSchema({
          locale: "fa",
          slug: "tosee-va-omran",
          title: "پروژهٔ توسعه و عمران",
          description:
            "مطالعهٔ موردی دفتر مرکزی توسعه و عمران در تهران؛ معماری، سازه، تأسیسات و مدیریت ساخت توسط ایستا برای ساختمانی اداری با ۱۲٬۵۰۰ مترمربع.",
        })}
      />
      <ProjectCasePage locale="fa" />
    </>
  );
}

export const metadata = staticMetadata("fa", "/projects/tosee-va-omran");
