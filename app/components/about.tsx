import type { Content } from "../data/content";

const statTone = ["stat stat--teal", "stat stat--yellow", "stat", "stat"];

export function About({ content }: { content: Content }) {
  const { about } = content;
  const locale = content.lang === "vi" ? "vi-VN" : "en-US";
  return (
    <section className="section section--blush" id="about" aria-labelledby="about-h">
      <div className="container about">
        <div className="about__copy">
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 id="about-h" data-split>
            {about.title}
          </h2>
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className={index === 0 ? "lead" : undefined} data-reveal>
              {paragraph}
            </p>
          ))}
        </div>
        <div>
          <div className="stats">
            {about.stats.map((stat, index) => (
              <div key={stat.label} className={statTone[index]} data-reveal="card">
                <p className="stat__value">
                  <span data-count={stat.value} data-locale={locale}>
                    {stat.value.toLocaleString(locale)}
                  </span>
                  {stat.suffix}
                </p>
                <p className="stat__label">{stat.label}</p>
              </div>
            ))}
          </div>
          <ul className="facts">
            {about.facts.map((fact) => (
              <li key={fact.name} data-reveal="row">
                <span className="facts__name">{fact.name}</span>
                {fact.detail ? <span className="facts__detail">{fact.detail}</span> : null}
                {fact.value ? <span className="facts__value">{fact.value}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
