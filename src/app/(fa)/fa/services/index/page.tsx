import { staticMetadata } from "@/lib/seo";
import { ServicesIndexPage } from "@/components/ista/ServicePages";


export default function ServicesIndex() {
  return <ServicesIndexPage locale="fa" />;
}

export const metadata = staticMetadata("fa", "/services/index");
