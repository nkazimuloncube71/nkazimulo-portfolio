import Navbar from "../Navbar/page";
import Footer from "../Footer/page";
import { PageIntro, SectionHeading } from "../_components";
import { skillGroups } from "../_data";

export default function SkillsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageIntro
          description="Technologies and creative tools I’m learning and using in my projects."
          eyebrow="My toolkit"
          title="Growing through practice."
        />
        <section
          aria-labelledby="skills-title"
          className="skills section-dark"
          id="skills"
        >
          <div className="section-shell">
            <SectionHeading
              description="A practical toolkit that continues to grow."
              label="Technical skills"
              number="02"
              title="Tools I work with."
              titleId="skills-title"
            />
            <div className="skill-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.number}>
                  <div className="skill-card-top">
                    <span className="skill-number">{group.number}</span>
                    <span aria-hidden="true" className="skill-cross">
                      +
                    </span>
                  </div>
                  <h3>{group.name}</h3>
                  <p>{group.summary}</p>
                  <ul aria-label={`${group.name} technologies`}>
                    {group.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
