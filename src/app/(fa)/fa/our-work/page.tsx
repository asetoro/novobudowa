import { staticMetadata } from "@/lib/seo";
import { OurWorkPage } from "@/components/ista/ProjectPages";


export default function OurWork() {
  return <OurWorkPage locale="fa" />;
}

export const metadata = staticMetadata("fa", "/our-work");
