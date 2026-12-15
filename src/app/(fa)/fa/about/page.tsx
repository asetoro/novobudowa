import { staticMetadata } from "@/lib/seo";
import AboutPage from "@/components/ista/AboutPage";


export default function About() {
  return <AboutPage locale="fa" />;
}

export const metadata = staticMetadata("fa", "/about");
