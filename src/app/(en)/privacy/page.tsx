import { staticMetadata } from "@/lib/seo";
import { PrivacyPage } from "@/components/ista/InfoPages";


export default function Privacy() {
  return <PrivacyPage locale="en" />;
}

export const metadata = staticMetadata("en", "/privacy");
