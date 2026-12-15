import { staticMetadata } from "@/lib/seo";
import AboutPage from "@/components/ista/AboutPage";


export default function About() {
  return <AboutPage locale="en" />;
}

export const metadata = staticMetadata("en", "/about");
