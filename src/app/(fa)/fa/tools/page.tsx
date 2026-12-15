import { staticMetadata } from "@/lib/seo";
import { ToolsPage } from "@/components/ista/InfoPages";


export default function Tools() {
  return <ToolsPage locale="fa" />;
}

export const metadata = staticMetadata("fa", "/tools");
