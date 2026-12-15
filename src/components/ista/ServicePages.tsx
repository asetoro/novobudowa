import Link from "next/link";
import { Arrow } from "@/components/icons";
import { content } from "@/data/ista/content";
import { BandHero, Blocks, FactStrip, Intro, Lines, MediaTriptych, PageNote, PeachCta, RowList, type Locale } from "./parts";

const base = (locale: Locale) => (locale === "fa" ? "/fa" : "");

export const SERVICE_SLUGS = [
  "architecture",
  "villa",
  "facade",
  "interior",
  "renovation",
  "permit-build",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

const matchingSlug = (title: string, index: number): ServiceSlug =>
  SERVICE_SLUGS[index] ?? SERVICE_SLUGS[0];

export function ServicesOverviewPage({ locale }: { locale: Locale }) {
  const c = content[locale].servicesOverview;
  const href = `${base(locale)}/services/index`;

  return (
    <div className="ip">
      <BandHero size="md" word={c.word} caption={c.caption} />

      <Intro label={c.eyebrow} title={c.title} lead={c.lead} meta={c.meta} />

      <section className="sv-index">
        <div className="sv-index__head">
          <p className="eyebrow ip-intro__label">{c.intro.label}</p>
          <h2 className="sv-index__title">{c.intro.title}</h2>
          <p className="sv-index__text">{c.intro.text}</p>
        </div>
        <ul className="sv-index__strip">
          {c.index.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="sv-body">
        <ol className="sv-depts">
          {c.departments.map((dept) => (
            <li className="sv-dept" key={dept.number}>
              <div className="sv-dept__left">
                <span className="sv-dept__num">{dept.number}</span>
                <h3 className="sv-dept__title">{dept.title}</h3>
                <p className="sv-dept__text">{dept.text}</p>
                <Link href={href} className="sv-dept__link">
                  {dept.link}
                  <Arrow />
                </Link>
              </div>
              <dl className="sv-dept__items">
                {dept.items.map((item) => (
                  <div key={item.title}>
                    <dt>{item.title}</dt>
                    <dd>{item.text}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
        <PageNote>{c.note}</PageNote>
      </section>
    </div>
  );
}

export function ServicesIndexPage({ locale }: { locale: Locale }) {
  const c = content[locale].servicesIndex;

  return (
    <div className="ip">
      <BandHero word={c.word} caption={c.caption} />
      <Intro label={c.eyebrow} title={c.title} lead={c.lead} meta={c.meta} />

      <section className="ip-paper">
        <RowList
          rows={c.rows}
          hrefFor={(_title, index) => `${base(locale)}/services/${matchingSlug(_title, index)}`}
        />
        <PageNote>{c.note}</PageNote>
      </section>

      <PeachCta
        title={c.cta.title}
        link={c.cta.link}
        href={`${base(locale)}/contact`}
      />
    </div>
  );
}

export function ServiceDetailPage({ locale, slug }: { locale: Locale; slug: ServiceSlug }) {
  const c = content[locale].servicePages[slug];
  const hasMedia = slug !== "renovation" && slug !== "permit-build";

  return (
    <div className="ip">
      <BandHero word={c.word} caption={c.caption} />
      <Intro label={c.eyebrow} title={c.title} lead={c.lead} meta={c.meta} />

      <section className="ip-paper">
        <Blocks blocks={c.blocks} />
        {hasMedia && <MediaTriptych />}
        {c.facts.length > 0 && <FactStrip facts={c.facts} />}
        <PageNote>{c.note}</PageNote>
      </section>

      <PeachCta title={c.cta.title} link={c.cta.link} href={`${base(locale)}/contact`} />
    </div>
  );
}

export { base };
