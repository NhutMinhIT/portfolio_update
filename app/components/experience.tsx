import type { Content, Job } from "../data/content";
import { Gauge, Layers, Sparkle } from "./icons";
import { ToolChips } from "./tool-chips";

function JobCard({ job, labels }: { job: Job; labels: Content["experience"]["labels"] }) {
  const groups = [
    { key: "built", label: labels.built, points: job.built, icon: <Layers size={18} /> },
    { key: "optimized", label: labels.optimized, points: job.optimized, icon: <Gauge size={18} /> },
    { key: "results", label: labels.results, points: job.results, icon: <Sparkle size={18} /> },
  ];
  return (
    <li className="job" data-job>
      <span className="job__marker" aria-hidden="true" />
      <article className="job__card" data-reveal="card">
        <header className="job__head">
          <div>
            <h3 className="job__company">{job.company}</h3>
            <p className="job__role">{job.role}</p>
          </div>
          <span className="pill">{job.period}</span>
        </header>
        <p className="job__context">{job.context}</p>
        <ToolChips tools={job.stack} label={labels.stack} className="job__chips" />
        <div className="job__cols">
          {groups.map((group) => (
            <div key={group.key}>
              <h4 className="job__label">
                <span className={`job__label-icon job__label-icon--${group.key}`}>{group.icon}</span>
                {group.label}
              </h4>
              <ul className="points">
                {group.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </article>
    </li>
  );
}

export function Experience({ content }: { content: Content }) {
  const { experience } = content;
  return (
    <section className="section" id="experience" aria-labelledby="experience-h">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">{experience.eyebrow}</p>
          <h2 id="experience-h" data-split>
            {experience.title}
          </h2>
          <p className="lead" data-reveal>
            {experience.intro}
          </p>
        </header>
        <div className="timeline" data-timeline>
          <span className="timeline__progress" aria-hidden="true" data-timeline-progress />
          <ol className="timeline__list">
            {experience.jobs.map((job) => (
              <JobCard key={job.company} job={job} labels={experience.labels} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
