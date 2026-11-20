import { projects, skillGroups } from "./_data";
import ContactForm from "./Contact/ContactForm";

export function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="M4.5 15.5 15 5m0 0H6m9 0v9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function ProjectCards() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.name}>
          <div className="project-card-content">
            <div className="project-card-heading">
              <span className="project-number">{project.number}</span>
              <span className="project-type">{project.type}</span>
            </div>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>
            {project.technologies.length > 0 ? (
              <ul
                aria-label={`${project.name} technologies`}
                className="project-technologies"
              >
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            ) : (
              <p className="project-tech-pending">
                Technology details not shared yet
              </p>
            )}
            {project.viewUrl ? (
              <div className="project-action">
                <a
                  aria-label={`View ${project.name}`}
                  className="project-view-button"
                  href={project.viewUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  View <ArrowIcon />
                </a>
                {project.viewAccessNote && (
                  <p className="project-access-note">{project.viewAccessNote}</p>
                )}
              </div>
            ) : (
              <p className="project-link-missing">
                Add a project URL to enable View
              </p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export function AboutSkillsOrbit() {
  return (
    <div
      aria-label={`My skills: ${skillGroups
        .map((group) => `${group.name}: ${group.tools.join(", ")}`)
        .join("; ")}`}
      className="about-skills-orbit"
      role="img"
    >
      <div aria-hidden="true" className="skills-orbit-track">
        <span className="skills-orbit-marker" />
      </div>
      <div aria-hidden="true" className="skills-orbit-inner" />
      <div className="skills-orbit-core">
        <span>360°</span>
        <strong>My skills</strong>
      </div>
      {skillGroups.map((group, index) => (
        <div
          aria-hidden="true"
          className={`skills-orbit-node skills-orbit-node-${index + 1}`}
          key={group.number}
        >
          <span>{group.name}</span>
          <small>{group.tools.join(" · ")}</small>
        </div>
      ))}
    </div>
  );
}

export function NightSky({ global = false }: { global?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`night-sky${global ? " night-sky-global" : ""}`}
    >
      <span className="night-stars" />
      <span className="night-moon" />
      <span className="night-clouds night-clouds-far" />
      <span className="night-clouds night-clouds-near" />
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section aria-label={eyebrow} className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-intro-description">{description}</p>
    </section>
  );
}

export function SectionHeading({
  number,
  label,
  title,
  titleId,
  description,
}: {
  number: string;
  label: string;
  title: string;
  titleId: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="section-kicker">
        <span>{number}</span>
        {label}
      </p>
      <h2 id={titleId}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

export function ContactSection({ number }: { number: string }) {
  return (
    <section
      aria-labelledby="contact-title"
      className="contact section-dark"
      id="contact"
    >
      <div className="section-shell contact-layout">
        <div>
          <SectionHeading
            label="Get in touch"
            number={number}
            title="Good things start with a conversation."
            titleId="contact-title"
          />
          <p className="contact-description">
            Have a question, feedback, or an opportunity to share? Send me a
            message and I&apos;ll get back to you.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
