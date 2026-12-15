import { staticMetadata } from "@/lib/seo";
import Hero from "@/components/ista/Hero";
import {
  HomeAbout,
  HomeClientZone,
  HomeManagement,
  HomeProcess,
  HomeProjects,
  HomeSolutions,
  HomeTestimonials,
} from "@/components/ista/home-sections";

export default function HomePage() {
  return (
    <>
      <Hero locale="en" />
      <HomeAbout locale="en" />
      <HomeSolutions locale="en" />
      <HomeClientZone locale="en" />
      <HomeProcess locale="en" />
      <HomeProjects locale="en" />
      <HomeManagement locale="en" />
      <HomeTestimonials locale="en" />
    </>
  );
}

export const metadata = staticMetadata("en", "/");
