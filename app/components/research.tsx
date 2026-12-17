import Image from "next/image";
import type { Content } from "../data/content";
import { photos } from "../data/photos";
import { publication } from "../data/shared";
import { CopyButton } from "./copy-button";
import { ArrowRight, FileText } from "./icons";

export function Research({ content }: { content: Content }) {
  const { research } = content;
  return (
    <section className="section" id="research" aria-labelledby="research-h">
      <div className="container research">
        <div className="research__copy">
          <p className="eyebrow">{research.eyebrow}</p>
          <h2 id="research-h" data-split>
            {research.title}
          </h2>
          <article className="paper" data-reveal="card">
            <p className="paper__kind">
              <FileText size={16} />
              {research.kind}
            </p>
            <h3 className="paper__title">{publication.title}</h3>
            <p className="paper__summary">{research.summary}</p>
          </article>
          <dl className="meta">
            {research.facts.map((fact) => (
              <div key={fact.name} data-reveal="row">
                <dt>{fact.name}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
          <div className="cite" data-reveal>
            <div className="cite__head">
              <span className="cite__label">{research.citationLabel}</span>
              <CopyButton text={publication.citation} label={research.copy} done={research.copied} />
            </div>
            <p className="cite__text">{publication.citation}</p>
          </div>
          {publication.url ? (
            <a className="btn btn--primary" href={publication.url} target="_blank" rel="noopener noreferrer">
              {research.readPaper}
              <ArrowRight />
            </a>
          ) : null}
        </div>
        <div className="research__media">
          <span className="research__orb" aria-hidden="true" data-parallax="-12" />
          <span className="research__dots" aria-hidden="true" data-parallax="10" />
          <figure className="photo-frame" data-reveal="photo">
            <Image
              src={photos.researchCertificate}
              alt={research.photoAlt}
              placeholder="blur"
              sizes="(min-width: 981px) 560px, 100vw"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
