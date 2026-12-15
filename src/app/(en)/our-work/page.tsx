import { staticMetadata } from "@/lib/seo";
import { OurWorkPage } from "@/components/ista/ProjectPages";


export default function OurWork() {
  return <OurWorkPage locale="en" />;
}

export const metadata = staticMetadata("en", "/our-work");
