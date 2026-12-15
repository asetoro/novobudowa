import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { content } from "@/data/ista/content";
import { caseGallery, ourWorkImage, projectCardImages, shortProjectImages } from "@/data/ista/projectImages";
import { BandHero, FactStrip, PageNote, PeachCta, type Locale } from "./parts";
import ProjectGallery from "./ProjectGallery";

const base = (locale: Locale) => (locale === "fa" ? "/fa" : "");

export const projectHref = (title: string, locale: Locale) => {
  const b = base(locale);
  if (/dasi/i.test(title)) return `${b}/projects/dasi-villa`;
  if (/hartouni/i.test(title)) return `${b}/projects/hartouni-interior`;
  if (/karimi/i.test(title)) return `${b}/projects/karimi-residence`;
  if (/mahmoudi/i.test(title)) return `${b}/projects/mahmoudi-villa`;
  if (/tose|omran/i.test(title)) return `${b}/projects/tosee-va-omran`;
  return `${b}/projects/tosee-va-omran`;
};

const cardImage = (index: number) => projectCardImages[index % projectCardImages.length];

export function ProjectsPage({ locale }: { locale: Locale }) {
  const c = content[locale].projects;

  return (
    <div className="ip pj">
      <BandHero size="xl" word={c.word} asHeading={false} />

      <section className="pj-lead">
        <p className="eyebrow pj-lead__eyebrow">{c.eyebrow}</p>
        <p className="pj-lead__text">{c.lead}</p>
        <p className="pj-lead__count">{c.count}</p>
      </section>

      <section className="pj-head">
        <p className="eyebrow pj-label">{c.label}</p>
        <h1 className="pj-title">{c.title}</h1>
        <p className="pj-intro">{c.intro}</p>

        <div className="pj-filters">
          <ul className="pj-filters__list">
            {c.filters.map((filter, i) => (
              <li key={filter} className={i === 0 ? "is-active" : ""}>
                {filter}
              </li>
            ))}
          </ul>
          <span className="pj-filters__count">{c.filterCount}</span>
        </div>
      </section>

      <ol className="pj-cards">
        {c.cards.map((card, i) => (
          <li className="pj-card" key={card.number}>
            <Link href={projectHref(card.title, locale)} className="pj-card__media">
              <Image
                src={cardImage(i)}
                alt={card.title}
                fill
                sizes="(max-width: 900px) 100vw, 94vw"
                className="pj-card__image"
              />
              <span className="pj-card__index">{card.number}</span>
              <span className="pj-card__caption">{card.caption}</span>
            </Link>
            <Link href={projectHref(card.title, locale)} className="pj-card__title">
              <span>{card.title}</span>
              <Arrow className="pj-card__arrow" />
            </Link>
            <p className="pj-card__meta">{card.meta}</p>
            <p className="pj-card__tags">{card.tags}</p>
            <p className="pj-card__outcome">{card.outcome}</p>
            {i < c.cards.length - 1 && <span className="pj-card__rule" aria-hidden="true" />}
          </li>
        ))}
      </ol>

      <button type="button" className="pj-more">
        <span>{c.loadMore}</span>
        <Arrow />
      </button>
    </div>
  );
}

export function OurWorkPage({ locale }: { locale: Locale }) {
  const c = content[locale].ourWork;

  return (
    <div className="ip ow">
      <BandHero word={c.word} caption={c.caption} asHeading={false} />
      <section className="ip-intro ow-intro">
        <p className="eyebrow ip-intro__label">{c.eyebrow}</p>
        <h1 className="ip-intro__title">{c.title}</h1>
        <div className="ip-intro__row">
          <p className="ip-intro__lead">{c.lead}</p>
          <p className="ip-intro__meta">{c.meta}</p>
        </div>
      </section>

      <section className="ow-body">
        <ul className="ow-grid">
          {c.cards.map((card) => (
            <li className="ow-card" key={card.number}>
              <Link href={projectHref(card.title, locale)} className="ow-card__link">
                <span className="ow-card__media">
                  <Image
                    src={ourWorkImage(card.number)}
                    alt={card.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 30vw"
                    className="ow-card__image"
                  />
                </span>
                <span className="ow-card__num">{card.number}</span>
                <span className="ow-card__title">{card.title}</span>
                <span className="ow-card__meta">{card.meta}</span>
              </Link>
            </li>
          ))}
        </ul>
        <PageNote>{c.note}</PageNote>
        <PeachCta title={c.cta.title} link={c.cta.link} href={`${base(locale)}/contact`} />
      </section>
    </div>
  );
}

export function ProjectCasePage({ locale }: { locale: Locale }) {
  const c = content[locale].projectCase;

  return (
    <div className="ip pc">
      <section className="pc-hero">
        <Image
          src={projectCardImages[0]}
          alt={c.title.replace(/\n/g, " ")}
          fill
          priority
          sizes="100vw"
          className="pc-hero__image"
        />
        <div className="pc-hero__inner">
          <Link href={`${base(locale)}/projects`} className="pc-hero__back">
            {c.back}
          </Link>
          <div className="pc-hero__body">
            <p className="eyebrow pc-hero__eyebrow">{c.eyebrow}</p>
            <h1 className="pc-hero__title">{c.title}</h1>
            <div className="pc-hero__row">
              <p className="pc-hero__meta">{c.meta}</p>
              <p className="pc-hero__year">{c.year}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pc-facts">
        <FactStrip facts={c.facts} />
      </section>

      <section className="pc-scope">
        <p className="eyebrow pc-label">{c.scopeLabel}</p>
        <h2 className="pc-scope__title">{c.scopeTitle}</h2>
        <dl className="pc-scope__grid">
          {c.scope.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pc-outcome">
        <p className="pc-outcome__number">{c.outcome.number}</p>
        <div className="pc-outcome__copy">
          <p className="pc-outcome__label">{c.outcome.label}</p>
          <p className="pc-outcome__text">{c.outcome.text}</p>
        </div>
      </section>

      <section className="pc-gallery">
        <p className="eyebrow pc-label">{c.galleryLabel}</p>
        <ProjectGallery images={caseGallery} locale={locale} label={c.title.replace(/\n/g, " ")} />
      </section>

      <section className="pc-next">
        <p className="eyebrow pc-label">{c.nextLabel}</p>
        <Link href={`${base(locale)}/projects`} className="pc-next__link">
          <span className="pc-next__title">{c.nextTitle}</span>
          <Arrow className="pc-next__arrow" />
        </Link>
      </section>
    </div>
  );
}

export function ProjectShortPage({ locale, slug }: { locale: Locale; slug: keyof typeof content.en.projectShorts }) {
  const c = content[locale].projectShorts[slug];
  const images = shortProjectImages[slug] ?? shortProjectImages["dasi-villa"];

  return (
    <div className="ip ps">
      <BandHero word={c.word} caption={c.caption} image={images[0]} asHeading={false} />
      <section className="ip-intro ip-intro--tight">
        <p className="eyebrow ip-intro__label">{c.eyebrow}</p>
        <h1 className="ip-intro__title">{c.title}</h1>
        <div className="ip-intro__row">
          <p className="ip-intro__lead">{c.lead}</p>
          <p className="ip-intro__meta">{c.meta}</p>
        </div>
      </section>

      <section className="ip-paper ps-body">
        <FactStrip facts={c.facts} />
        <ol className="ip-blocks ps-blocks">
          {c.blocks.map((block) => (
            <li className="ip-block" key={block.number + block.title}>
              <span className="ip-block__num">{block.number}</span>
              <h2 className="ip-block__title">{block.title}</h2>
              <p className="ip-block__text">{block.text}</p>
            </li>
          ))}
        </ol>
        <div className="ip-media ps-media">
          {images.map((src, i) => (
            <span className={`ip-media__item ip-media__item--${i + 1}`} key={src + i}>
              <Image
                src={src}
                alt={`${c.title.replace(/\n/g, " ")} — ${locale === "fa" ? "تصویر" : "image"} ${i + 1}`}
                fill
                sizes="(max-width: 900px) 100vw, 30vw"
                className="ip-media__image"
              />
            </span>
          ))}
        </div>
        <PageNote>{c.note}</PageNote>
        <PeachCta title={c.cta.title} link={c.cta.link} href={`${base(locale)}/contact`} />
      </section>
    </div>
  );
}
