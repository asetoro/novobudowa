import { staticMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { content } from "@/data/ista/content";
import JsonLd from "@/components/seo/JsonLd";
import { FaqPage } from "@/components/ista/InfoPages";

export default function Faq() {
  return (
    <>
      <JsonLd data={faqSchema({ locale: "en", items: content.en.faq.items })} />
      <FaqPage locale="en" />
    </>
  );
}

export const metadata = staticMetadata("en", "/faq");
