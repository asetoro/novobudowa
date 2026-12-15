import { staticMetadata } from "@/lib/seo";
import { JournalPage } from "@/components/ista/InfoPages";


export default function Journal() {
  return <JournalPage locale="fa" />;
}

export const metadata = staticMetadata("fa", "/journal");
