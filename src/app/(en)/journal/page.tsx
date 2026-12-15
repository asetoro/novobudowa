import { staticMetadata } from "@/lib/seo";
import { JournalPage } from "@/components/ista/InfoPages";


export default function Journal() {
  return <JournalPage locale="en" />;
}

export const metadata = staticMetadata("en", "/journal");
