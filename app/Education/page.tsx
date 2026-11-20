import Navbar from "../Navbar/page";
import Footer from "../Footer/page";
import { PageIntro, SectionHeading, ArrowIcon } from "../_components";

export default function EducationPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageIntro
          description="Learning is part of the work. Here’s where I’m building my foundation."
          eyebrow="Education & growth"
          title="A journey in progress."
        />
        <section
          aria-labelledby="learning-title"
          className="learning section-light"
          id="learning"
        >
          <div className="section-shell learning-layout">
            <SectionHeading
              description="My current study and continued learning."
              label="Learning journey"
              number="05"
              title="Building my foundation."
              titleId="learning-title"
            />
            <div className="learning-list">
              <article className="learning-item">
                <span aria-hidden="true" className="learning-marker">
                  01
                </span>
                <div>
                  <p className="learning-type">CURRENT STUDY</p>
                  <h3>Software Engineering</h3>
                  <p className="learning-detail">
                    PDC Uncommon.org <span>·</span> One-year course
                  </p>
                </div>
                <span className="learning-status">IN PROGRESS</span>
              </article>
              <article className="learning-item">
                <span aria-hidden="true" className="learning-marker">
                  02
                </span>
                <div>
                  <p className="learning-type">ONLINE LEARNING</p>
                  <h3>Coursera course</h3>
                  <p className="learning-detail">
                    Certificate available to verify
                  </p>
                </div>
                <a
                  aria-label="Verify Coursera certificate"
                  className="learning-link"
                  href="https://www.coursera.org/account/accomplishments/verify/ETWGIW9NW3PM"
                  rel="noreferrer"
                  target="_blank"
                >
                  <ArrowIcon />
                </a>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
