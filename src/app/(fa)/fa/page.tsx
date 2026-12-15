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
      <Hero locale="fa" />
      <HomeAbout locale="fa" />
      <HomeSolutions locale="fa" />
      <HomeClientZone locale="fa" />
      <HomeProcess locale="fa" />
      <HomeProjects locale="fa" />
      <HomeManagement locale="fa" />
      <HomeTestimonials locale="fa" />
    </>
  );
}

export const metadata = staticMetadata("fa", "/");
