import { staticMetadata } from "@/lib/seo";
import { PrivacyPage } from "@/components/ista/InfoPages";


export default function Privacy() {
  return <PrivacyPage locale="fa" />;
}

export const metadata = staticMetadata("fa", "/privacy");
