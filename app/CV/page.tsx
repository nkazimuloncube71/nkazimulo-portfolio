import Navbar from "../Navbar/page";
import Footer from "../Footer/page";
import { PageIntro } from "../_components";

export default function CVPage() {
  return (
    <>
      <Navbar />
      <main className="cv-page">
        <PageIntro
          description="View or download my CV as a PDF."
          eyebrow="Curriculum vitae"
          title="Nkazimulo Ncube."
        />
        <section aria-label="Curriculum vitae PDF" className="cv-section">
          <div className="section-shell">
            <div className="cv-actions">
              <a className="button button-primary" href="/cv.pdf" download>
                Download CV <span aria-hidden="true">↓</span>
              </a>
            </div>
            <iframe
              className="cv-pdf-viewer"
              src="/cv.pdf"
              title="Nkazimulo Ncube's CV"
            />
            <p className="cv-pdf-fallback">
              If the PDF does not appear,{" "}
              <a href="/cv.pdf" download>
                download the CV
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
