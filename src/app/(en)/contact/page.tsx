import { staticMetadata } from "@/lib/seo";
import { contactPageSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import ContactPage from "@/components/ista/ContactPage";

export default function Contact() {
  return (
    <>
      <JsonLd data={contactPageSchema({ locale: "en" })} />
      <ContactPage locale="en" />
    </>
  );
}

export const metadata = staticMetadata("en", "/contact");
