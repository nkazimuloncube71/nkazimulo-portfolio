import Navbar from "../Navbar/page";
import Footer from "../Footer/page";
import { PageIntro, SectionHeading } from "../_components";

const focusAreas = [
  {
    number: "01",
    name: "Frontend websites",
    summary:
      "Practicing responsive website layouts and interfaces with React, JavaScript, and Tailwind CSS.",
  },
  {
    number: "02",
    name: "Backend foundations",
    summary:
      "Building my server-side skills with Python and Django through projects such as an online gift shop.",
  },
  {
    number: "03",
    name: "UI/UX design",
    summary:
      "Exploring user interface design and prototyping in Figma.",
  },
];

export default function ServicePage() {
  return (
    <>
      <Navbar />
      <main>
        <PageIntro
          description="Areas I’m currently developing through study and hands-on projects."
          eyebrow="Areas of focus"
          title="Building skills with purpose."
        />
        <section
          aria-labelledby="service-title"
          className="skills section-dark"
          id="services"
        >
          <div className="section-shell">
            <SectionHeading
              description="These are learning areas, not claims of professional service experience."
              label="Current focus"
              number="04"
              title="Where I’m putting in the work."
              titleId="service-title"
            />
            <div className="skill-grid">
              {focusAreas.map((area) => (
                <article className="skill-card" key={area.number}>
                  <div className="skill-card-top">
                    <span className="skill-number">{area.number}</span>
                    <span aria-hidden="true" className="skill-cross">
                      +
                    </span>
                  </div>
                  <h3>{area.name}</h3>
                  <p>{area.summary}</p>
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
