import Image from "next/image";
import { data } from "@/data/site";
import Reveal from "./Reveal";
import { LinkedInIcon } from "./icons";

export default function Management() {
  const management = data.management;

  return (
    <section className="management" id="zarzad">
      <div className="management__content">
        <p className="eyebrow">{management.tag}</p>

        <Reveal className="management__quote">
          <span className="management__mark" aria-hidden="true" />
          {management.quote.split("\n\n").map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </Reveal>

        <Reveal className="management__people" delay={120}>
          {management.people.map((person) => (
            <a
              key={person.name}
              href={person.href}
              target="_blank"
              rel="noreferrer"
              className="person"
            >
              <LinkedInIcon className="person__icon" />
              <span>{person.name}</span>
            </a>
          ))}
        </Reveal>
      </div>

      <div className="management__media">
        <Image
          src={management.image}
          alt="Bartosz Michalski i Bartłomiej Bogacz — zarząd NOVOBUDOWA"
          fill
          sizes="(max-width: 900px) 100vw, 48vw"
          className="management__image"
        />
        <span className="management__dot" aria-hidden="true" />
      </div>
    </section>
  );
}
