import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { data } from "@/data/site";

export const metadata: Metadata = {
  title: "Polityka cookies",
  description:
    "Informacje o plikach cookies wykorzystywanych w serwisie NOVOBUDOWA.",
};

const categories = [
  {
    title: "Wymagane",
    text: "Zapewniają podstawowe działanie witryny i są niezbędne do jej prawidłowego oraz bezpiecznego funkcjonowania. Umożliwiają nawigację między stronami, zapamiętują wcześniejsze działania i optymalizują wydajność serwisu.",
  },
  {
    title: "Marketingowe",
    text: "Pozwalają dopasować komunikację i treści do potrzeb użytkowników oraz mierzyć skuteczność działań reklamowych. Wykorzystywane są wyłącznie po wyrażeniu zgody.",
  },
  {
    title: "Analityczne",
    text: "Pomagają zrozumieć, w jaki sposób użytkownicy korzystają z witryny — zliczają wizyty, identyfikują źródła ruchu i pozwalają rozwijać serwis w oparciu o realne dane.",
  },
];

export default function CookiesPage() {
  return (
    <>
      <PageHero
        eyebrow="informacje prawne"
        title="Polityka cookies"
        description="W tym serwisie wykorzystujemy pliki cookies. Korzystając ze strony, wyrażasz zgodę na ich wykorzystywanie zgodnie z poniższymi zasadami."
      />

      <section className="page-section page-section--paper">
        <div className="container">
          <div className="cookie-copy">
            <div>
              <h2>Czym są pliki cookies?</h2>
              <p>
                Pliki cookies to niewielkie pliki tekstowe zapisywane na
                urządzeniu użytkownika podczas korzystania z serwisu. Dzięki nim
                strona może zapamiętać preferencje, utrzymać sesję i lepiej
                dopasować treści do potrzeb odwiedzających.
              </p>
            </div>

            <div>
              <h2>Jakie pliki wykorzystujemy?</h2>
              <div className="timeline" style={{ marginTop: 18 }}>
                {categories.map((category, index) => (
                  <div className="timeline__item" key={category.title}>
                    <span className="timeline__num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="timeline__title">{category.title}</h3>
                    <p className="timeline__text">{category.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2>Zarządzanie zgodami</h2>
              <p>
                Zgody można w każdej chwili zmienić lub wycofać, usuwając pliki
                cookies z przeglądarki lub korzystając z panelu ustawień cookies
                dostępnego w stopce serwisu. Ograniczenie plików wymaganych może
                wpłynąć na prawidłowe działanie strony.
              </p>
            </div>

            <div>
              <h2>Kontakt</h2>
              <p>
                W sprawach dotyczących przetwarzania danych osobowych i plików
                cookies prosimy o kontakt pod adresem{" "}
                <a
                  href={`mailto:${data.site.email}`}
                  style={{ textDecoration: "underline" }}
                >
                  {data.site.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
