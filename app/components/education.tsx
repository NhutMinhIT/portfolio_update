import type { Content } from "../data/content";
import { Cap, External, Trophy } from "./icons";

export function Education({ content }: { content: Content }) {
  const { education } = content;
  return (
    <section className="section section--blush" id="education" aria-labelledby="education-h">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{education.eyebrow}</p>
          <h2 id="education-h" data-split>
            {education.title}
          </h2>
        </header>
        <div className="edu">
          <div>
            <h3 className="edu__title">
              <span className="edu__title-icon">
                <Cap />
              </span>
              {education.degreesLabel}
            </h3>
            {education.degrees.map((degree) => (
              <article className="degree" key={degree.name} data-reveal="card">
                <span className="degree__year">{degree.value}</span>
                <h4>{degree.name}</h4>
                <p>{degree.detail}</p>
              </article>
            ))}
          </div>
          <div>
            <h3 className="edu__title">
              <span className="edu__title-icon edu__title-icon--award">
                <Trophy />
              </span>
              {education.awardsLabel}
            </h3>
            <ul className="awards">
              {education.awards.map((award) => (
                <li className="award" key={award.name} data-reveal="row">
                  <span className="award__year">{award.value}</span>
                  <div>
                    {award.href ? (
                      <a className="award__name text-link" href={award.href} target="_blank" rel="noopener noreferrer">
                        {award.name}
                        <External size={15} />
                      </a>
                    ) : (
                      <p className="award__name">{award.name}</p>
                    )}
                    <p className="award__detail">{award.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
