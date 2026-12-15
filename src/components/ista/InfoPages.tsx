import { Arrow } from "@/components/icons";
import { content } from "@/data/ista/content";
import { BandHero, Intro, PageNote, PeachCta, RowList, type Locale } from "./parts";

const base = (locale: Locale) => (locale === "fa" ? "/fa" : "");

const JOURNAL_LINKS = [
  "/journal/government-can-regulate-property-pricing",
  "/journal",
  "/journal/architecture-with-modern-technology",
  "/journal/feng-shui",
];

export function ToolsPage({ locale }: { locale: Locale }) {
  const c = content[locale].tools;

  return (
    <div className="ip tl">
      <BandHero asHeading={false} size="md" word={c.word} caption={c.caption} />
      <section className="ip-intro tl-intro">
        <p className="eyebrow ip-intro__label">{c.eyebrow}</p>
        <h1 className="ip-intro__title">{c.title}</h1>
        <div className="ip-intro__row">
          <p className="ip-intro__lead">{c.lead}</p>
          <p className="ip-intro__meta">{c.meta}</p>
        </div>
      </section>

      <section className="tl-stack">
        <p className="eyebrow tl-stack__label">{c.intro.label}</p>
        <div className="tl-stack__row">
          <h2 className="tl-stack__title">{c.intro.title}</h2>
          <p className="tl-stack__text">{c.intro.text}</p>
        </div>
      </section>

      <section className="ip-paper tl-body">
        <div className="tl-groups">
          {c.groups.map((group) => (
            <section className="tl-group" key={group.number}>
              <span className="tl-group__num">{group.number}</span>
              <h2 className="tl-group__title">{group.title}</h2>
              <ul className="tl-tools">
                {group.tools.map((tool) => (
                  <li className="tl-tool" key={tool.name}>
                    <span className="tl-tool__name">{tool.name}</span>
                    <span className="tl-tool__use">{tool.use}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <PageNote>{c.note}</PageNote>
      </section>
    </div>
  );
}

export function CredentialsPage({ locale }: { locale: Locale }) {
  const c = content[locale].credentials;

  return (
    <div className="ip cr">
      <BandHero asHeading={false} size="md" word={c.word} caption={c.caption} />
      <section className="ip-intro cr-intro">
        <p className="eyebrow ip-intro__label">{c.eyebrow}</p>
        <h1 className="ip-intro__title">{c.title}</h1>
        <div className="ip-intro__row">
          <p className="ip-intro__lead">{c.lead}</p>
          <p className="ip-intro__meta">{c.meta}</p>
        </div>
      </section>

      <section className="cr-certs">
        <div className="cr-head">
          <p className="eyebrow cr-label">{c.certLabel}</p>
          <h2 className="cr-title">{c.certTitle}</h2>
          <p className="cr-note">{c.certNote}</p>
        </div>
        <ul className="cr-grid">
          {c.certs.map((cert) => (
            <li className="cr-card" key={cert.number}>
              <span className="cr-card__num">{cert.number}</span>
              <h3 className="cr-card__name">{cert.name}</h3>
              <p className="cr-card__issuer">{cert.issuer}</p>
              <span className="cr-card__rule" aria-hidden="true" />
              <p className="cr-card__body">{cert.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="cr-quotes">
        <p className="eyebrow cr-label">{c.testLabel}</p>
        <h2 className="cr-title cr-title--light">{c.testTitle}</h2>
        <ol className="cr-quote-list">
          {c.quotes.map((quote) => (
            <li className="cr-quote" key={quote.author}>
              <span className="cr-quote__mark" aria-hidden="true">
                “
              </span>
              <p className="cr-quote__text">{quote.text}</p>
              <div className="cr-quote__by">
                <span className="cr-quote__author">{quote.author}</span>
                <span className="cr-quote__meta">{quote.meta}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export function JournalPage({ locale }: { locale: Locale }) {
  const c = content[locale].journal;

  return (
    <div className="ip jr">
      <BandHero asHeading={false} word={c.word} caption={c.caption} />
      <section className="ip-intro">
        <p className="eyebrow ip-intro__label">{c.eyebrow}</p>
        <h1 className="ip-intro__title">{c.title}</h1>
        <div className="ip-intro__row">
          <p className="ip-intro__lead">{c.lead}</p>
          <p className="ip-intro__meta">{c.meta}</p>
        </div>
      </section>

      <section className="ip-paper jr-body">
        <RowList
          rows={c.rows.map((row) => ({ ...row, meta: row.meta }))}
          hrefFor={(_title, index) => `${base(locale)}${JOURNAL_LINKS[index] ?? "/journal"}`}
        />
        <PageNote>{c.note}</PageNote>
        <PeachCta title={c.cta.title} link={c.cta.link} href={`${base(locale)}/contact`} />
      </section>
    </div>
  );
}

export function ArticlePage({ locale, slug }: { locale: Locale; slug: keyof typeof content.en.articles }) {
  const c = content[locale].articles[slug];

  return (
    <div className="ip ar">
      <BandHero asHeading={false} word={c.word} caption={c.caption} />
      <section className="ip-intro">
        <p className="eyebrow ip-intro__label">{c.eyebrow}</p>
        <h1 className="ip-intro__title">{c.title}</h1>
        <div className="ip-intro__row">
          <p className="ip-intro__lead">{c.lead}</p>
          <p className="ip-intro__meta">{c.meta}</p>
        </div>
      </section>

      <section className="ip-paper ar-body">
        <ol className="ip-blocks">
          {c.blocks.map((block) => (
            <li className="ip-block" key={block.number + block.title}>
              <span className="ip-block__num">{block.number}</span>
              <h2 className="ip-block__title">{block.title}</h2>
              <p className="ip-block__text">{block.text}</p>
            </li>
          ))}
          {c.quote && (
            <li className="ar-quote">
              <span className="ar-quote__mark" aria-hidden="true">
                “
              </span>
              <p className="ar-quote__text">{c.quote.text}</p>
              <div className="ar-quote__by">
                <span>{c.quote.author}</span>
                <span>{c.quote.meta}</span>
              </div>
            </li>
          )}
        </ol>

        <div className="ip-media ar-media">
          {[0, 1, 2].map((i) => (
            <span className={`ip-media__item ip-media__item--${i + 1}`} key={i} />
          ))}
        </div>
        <PageNote>{c.note}</PageNote>
        <PeachCta title={c.cta.title} link={c.cta.link} href={`${base(locale)}/journal`} />
      </section>
    </div>
  );
}

export function FaqPage({ locale }: { locale: Locale }) {
  const c = content[locale].faq;

  return (
    <div className="ip fq">
      <BandHero asHeading={false} word={c.word} caption={c.caption} />
      <section className="ip-intro">
        <p className="eyebrow ip-intro__label">{c.eyebrow}</p>
        <h1 className="ip-intro__title">{c.title}</h1>
        <div className="ip-intro__row">
          <p className="ip-intro__lead">{c.lead}</p>
          <p className="ip-intro__meta">{c.meta}</p>
        </div>
      </section>

      <section className="ip-paper fq-body">
        <p className="eyebrow fq-label">{c.label}</p>
        <ol className="fq-list">
          {c.items.map((item) => (
            <li className="fq-item" key={item.number}>
              <span className="fq-item__num">{item.number}</span>
              <div className="fq-item__content">
                <h2 className="fq-item__q">{item.question}</h2>
                <p className="fq-item__a">{item.answer}</p>
              </div>
              <span className="fq-item__mark" aria-hidden="true">
                +
              </span>
            </li>
          ))}
        </ol>
        <PageNote>{c.note}</PageNote>
      </section>
    </div>
  );
}

export function PrivacyPage({ locale }: { locale: Locale }) {
  const c = content[locale].privacy;

  return (
    <div className="ip lw">
      <BandHero asHeading={false} word={c.word} caption={c.caption} />
      <section className="ip-intro">
        <p className="eyebrow ip-intro__label">{c.eyebrow}</p>
        <h1 className="ip-intro__title">{c.title}</h1>
        <div className="ip-intro__row">
          <p className="ip-intro__lead">{c.lead}</p>
          <p className="ip-intro__meta">{c.meta}</p>
        </div>
      </section>

      <section className="ip-paper lw-body">
        <p className="eyebrow lw-label">{c.label}</p>
        <p className="lw-lead">{c.lead}</p>
        <ol className="lw-list">
          {c.sections.map((section) => (
            <li className="lw-section" key={section.number}>
              <span className="lw-section__num">{section.number}</span>
              <h2 className="lw-section__title">{section.title}</h2>
              <p className="lw-section__text">{section.text}</p>
            </li>
          ))}
        </ol>
        <PageNote>{c.note}</PageNote>
      </section>
    </div>
  );
}

export { Arrow };
