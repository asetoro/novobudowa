import { staticMetadata } from "@/lib/seo";
import { ToolsPage } from "@/components/ista/InfoPages";


export default function Tools() {
  return <ToolsPage locale="en" />;
}

export const metadata = staticMetadata("en", "/tools");
