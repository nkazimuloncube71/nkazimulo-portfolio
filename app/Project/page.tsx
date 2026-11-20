import Navbar from "../Navbar/page";
import Footer from "../Footer/page";
import { PageIntro, ProjectCards, SectionHeading } from "../_components";

export default function ProjectPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageIntro
          description="Real website and design projects from my learning journey."
          eyebrow="Selected work"
          title="Learning by making."
        />
        <section
          aria-labelledby="projects-title"
          className="projects section-light"
          id="projects"
        >
          <div className="section-shell">
            <SectionHeading
              description="A selection of projects I have worked on or explored."
              label="Projects"
              number="03"
              title="Built through practice."
              titleId="projects-title"
            />
            <ProjectCards />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
