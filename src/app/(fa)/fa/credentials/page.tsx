import { staticMetadata } from "@/lib/seo";
import { CredentialsPage } from "@/components/ista/InfoPages";


export default function Credentials() {
  return <CredentialsPage locale="fa" />;
}

export const metadata = staticMetadata("fa", "/credentials");
