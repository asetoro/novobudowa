import Link from "next/link";
import { data } from "@/data/site";
import { Arrow } from "./icons";

export default function CtaSection({
  title = "Gotowy na nowe widoki?",
  text = "Napisz do nas. Znajdziemy rozwiązanie.",
  buttonText = data.footer.buttonText,
  href = "/kontakt",
}: {
  title?: string;
  text?: string;
  buttonText?: string;
  href?: string;
}) {
  return (
    <section className="cta-band">
      <div>
        <h2 className="cta-band__title">{title}</h2>
        {text && <p className="cta-band__text">{text}</p>}
      </div>
      <Link href={href} className="pill-btn pill-btn--dark">
        <span>{buttonText}</span>
        <Arrow className="pill-btn__arrow" />
      </Link>
    </section>
  );
}
