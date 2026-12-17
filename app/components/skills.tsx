import type { Content } from "../data/content";
import { skills, toolIcons } from "../data/shared";
import { ToolChips } from "./tool-chips";

/** The dark band: four groups of tools, then their marks running past. */
export function Skills({ content }: { content: Content }) {
  const marks = Array.from(new Set(Object.values(toolIcons).map((icon) => icon.file)));
  return (
    <section className="section section--teal" id="skills" aria-labelledby="skills-h">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{content.skills.eyebrow}</p>
          <h2 id="skills-h" data-split>
            {content.skills.title}
          </h2>
          <p className="lead" data-reveal>
            {content.skills.intro}
          </p>
        </header>
        <div className="skills-grid">
          {skills.map((group, index) => (
            <div className="skill-card" key={group.category} data-reveal="card">
              <span className="skill-card__num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{group.category}</h3>
              <ToolChips tools={group.items} label={group.category} />
            </div>
          ))}
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marks, ...marks].map((file, index) => (
            <span className="marquee__tile" key={`${file}-${index}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/icons/${file}.svg`} alt="" width={36} height={36} loading="lazy" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
