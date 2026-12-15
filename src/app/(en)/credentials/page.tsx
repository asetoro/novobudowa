import { staticMetadata } from "@/lib/seo";
import { CredentialsPage } from "@/components/ista/InfoPages";


export default function Credentials() {
  return <CredentialsPage locale="en" />;
}

export const metadata = staticMetadata("en", "/credentials");
