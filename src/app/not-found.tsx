import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Arrow } from "@/components/icons";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="Nic tutaj nie ma :("
        description="Strona, której szukasz, mogła zostać przeniesiona lub usunięta."
      />
      <section className="page-section page-section--paper">
        <div className="container">
          <Link href="/" className="pill-btn pill-btn--dark">
            <span>wróć do strony głównej</span>
            <Arrow className="pill-btn__arrow" />
          </Link>
        </div>
      </section>
    </>
  );
}
