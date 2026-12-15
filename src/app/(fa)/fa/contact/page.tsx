import { staticMetadata } from "@/lib/seo";
import { contactPageSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import ContactPage from "@/components/ista/ContactPage";

export default function Contact() {
  return (
    <>
      <JsonLd data={contactPageSchema({ locale: "fa" })} />
      <ContactPage locale="fa" />
    </>
  );
}

export const metadata = staticMetadata("fa", "/contact");
