import Navbar from "../Navbar/page";
import Footer from "../Footer/page";
import {
  AboutSkillsOrbit,
  PageIntro,
  SectionHeading,
} from "../_components";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageIntro
          description="A little about the person behind the keyboard."
          eyebrow="About me"
          title="Curiosity is where my journey starts."
        />
        <section aria-labelledby="about-title" className="about section-light">
          <div className="section-shell about-layout">
            <SectionHeading
              description="Growing my skills through practice and real projects."
              label="My approach"
              number="01"
              title="Learning by making."
              titleId="about-title"
            />
            <AboutSkillsOrbit />
            <div className="about-copy about-copy-wide">
              <p className="about-lead">
                I&apos;m Nkazimulo Ncube, an aspiring software and web developer
                based in Lupane, Zimbabwe.
              </p>
              <p>
                I&apos;m developing my skills in frontend and backend
                development, web technologies, and UI/UX design. Each project
                gives me a chance to learn something new and keep moving
                forward.
              </p>
              <div className="about-location">
                <span aria-hidden="true" className="location-symbol">
                  +
                </span>
                <span>
                  <small>BASED IN</small>
                  <strong>Lupane, Zimbabwe</strong>
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
