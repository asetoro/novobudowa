import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { data } from "@/data/site";
import { Arrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Skontaktuj się z NOVOBUDOWA — ul. Zaborska 1, 31-354 Kraków. Telefon: +48 12 307 65 62.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="kontakt"
        title="Porozmawiajmy o Twoim projekcie"
        description="Opowiedz nam o architekturze, terminach i oczekiwaniach. Odpowiemy konkretnie — bez obietnic bez pokrycia."
      />

      <section className="page-section page-section--paper">
        <div className="container contact-grid">
          <div className="contact-list">
            <div className="contact-item">
              <span className="micro-label">telefon</span>
              <a href={`tel:${data.site.phone1.replace(/\s/g, "")}`}>
                {data.site.phone1}
              </a>
              <br />
              <a href={`tel:${data.site.phone2.replace(/\s/g, "")}`}>
                {data.site.phone2}
              </a>
            </div>
            <div className="contact-item">
              <span className="micro-label">e-mail</span>
              <a href={`mailto:${data.site.email}`}>{data.site.email}</a>
            </div>
            <div className="contact-item">
              <span className="micro-label">firma</span>
              <p>
                {data.site.company}
                <br />
                {data.site.address}
                <br />
                {data.site.nip}
              </p>
            </div>
            <div className="contact-item">
              <span className="micro-label">godziny otwarcia</span>
              <p>poniedziałek – piątek, 8:00 – 16:00</p>
            </div>
            <Link
              href="https://maps.google.com/?q=Zaborska+1,+31-354+Krak%C3%B3w"
              target="_blank"
              rel="noreferrer"
              className="realizations__all"
              style={{ width: "fit-content" }}
            >
              zobacz nas na mapie
              <Arrow />
            </Link>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="page-section page-section--peach">
        <div className="container two-col" style={{ alignItems: "end" }}>
          <div>
            <p className="eyebrow">showroom</p>
            <h2 className="h2" style={{ marginTop: 18 }}>
              ul. Zaborska 1
              <br />
              31-354 Kraków
            </h2>
          </div>
          <p
            style={{
              maxWidth: 460,
              fontSize: 13,
              lineHeight: 1.7,
              color: "rgba(10, 10, 10, 0.65)",
            }}
          >
            Zapraszamy do kontaktu i umówienia spotkania. Chętnie pokażemy
            próbki profili, omówimy detale techniczne i przeanalizujemy Twój
            projekt na miejscu lub online.
          </p>
        </div>
      </section>
    </>
  );
}
