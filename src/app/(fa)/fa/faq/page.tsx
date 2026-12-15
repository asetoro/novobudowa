import { staticMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { content } from "@/data/ista/content";
import JsonLd from "@/components/seo/JsonLd";
import { FaqPage } from "@/components/ista/InfoPages";

export default function Faq() {
  return (
    <>
      <JsonLd data={faqSchema({ locale: "fa", items: content.fa.faq.items })} />
      <FaqPage locale="fa" />
    </>
  );
}

export const metadata = staticMetadata("fa", "/faq");
