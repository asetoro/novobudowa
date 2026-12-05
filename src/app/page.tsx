import About from "@/components/About";
import Architect from "@/components/Architect";
import Hero from "@/components/Hero";
import Management from "@/components/Management";
import Process from "@/components/Process";
import Realizations from "@/components/Realizations";
import Solutions from "@/components/Solutions";
import Testimonials from "@/components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Solutions />
      <Architect />
      <Process />
      <Realizations />
      <Management />
      <Testimonials />
    </>
  );
}
