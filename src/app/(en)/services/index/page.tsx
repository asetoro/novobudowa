import { staticMetadata } from "@/lib/seo";
import { ServicesIndexPage } from "@/components/ista/ServicePages";


export default function ServicesIndex() {
  return <ServicesIndexPage locale="en" />;
}

export const metadata = staticMetadata("en", "/services/index");
