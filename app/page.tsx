import Image from "next/image";
import Link from "next/link";
import { ContactSection, ProjectCards } from "./_components";
import { skillGroups } from "./_data";

function ArrowIcon() {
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

function SectionHeading({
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

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a aria-label="Nkazimulo Ncube, home" className="wordmark" href="#home">
          <span className="wordmark-mark">N</span>
          <span>
            Nkazimulo Ncube
            <small>SOFTWARE &amp; WEB DEVELOPER</small>
          </span>
        </a>

        <nav aria-label="Main navigation" className="desktop-nav">
          <Link href="/About">About</Link>
          <Link href="/Skills">Skills</Link>
          <Link href="/Project">Projects</Link>
          <Link href="/Service">Services</Link>
          <Link href="/Education">Learning</Link>
          <Link className="nav-contact" href="/Contact">
            Contact <ArrowIcon />
          </Link>
        </nav>

        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">
            <span />
            <span />
          </summary>
          <nav aria-label="Mobile navigation">
            <Link href="/About">About</Link>
            <Link href="/Skills">Skills</Link>
            <Link href="/Project">Projects</Link>
            <Link href="/Service">Services</Link>
            <Link href="/Education">Learning</Link>
            <Link href="/Contact">Contact</Link>
          </nav>
        </details>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" />
              ASPIRING SOFTWARE DEVELOPER
            </p>
            <h1 id="hero-title">
              Learning to build
              <br />
              <span>with purpose.</span>
            </h1>
            <p className="hero-description">
              I&apos;m Nkazimulo Ncube, an aspiring software and web developer
              from Lupane, Zimbabwe. I&apos;m growing my skills across frontend,
              backend, and UI/UX design by working on real projects.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#about">
                A little about me <ArrowIcon />
              </a>
              <a className="text-link" href="#contact">
                Let&apos;s connect
              </a>
            </div>
            <div className="hero-meta" aria-label="Location and focus">
              <span>LUPANE, ZIMBABWE</span>
              <span className="meta-divider" />
              <span>WEB · SOFTWARE · DESIGN</span>
            </div>
          </div>

          <div className="hero-visual">
            <div aria-hidden="true" className="visual-orbit orbit-one" />
            <div aria-hidden="true" className="visual-orbit orbit-two" />
            <div className="portrait-frame">
              <Image
                alt="Portrait of Nkazimulo Ncube"
                className="portrait"
                height={577}
                priority
                src="/images/image1.png"
                width={433}
              />
            </div>
            <div className="portrait-caption">
              <span className="caption-mark">NC</span>
              <span>
                <strong>Nkazimulo Ncube</strong>
                <small>Curious by nature. Building every day.</small>
              </span>
            </div>
            <span aria-hidden="true" className="visual-index">
              01 / 04
            </span>
          </div>
          <a aria-label="Scroll to about section" className="scroll-cue" href="#about">
            <span />
            SCROLL TO EXPLORE
          </a>
        </section>

        <section aria-labelledby="about-title" className="about section-light" id="about">
          <div className="section-shell about-layout">
            <SectionHeading
              description="A little about the person behind the keyboard."
              label="A bit about me"
              number="01"
              title="Curiosity is where my journey starts."
              titleId="about-title"
            />
            <div className="about-copy">
              <p className="about-lead">
                I&apos;m an aspiring developer who enjoys turning ideas into
                useful digital experiences.
              </p>
              <p>
                I&apos;m developing my skills in frontend and backend
                development, web technologies, and UI/UX design. Each project
                gives me a chance to learn something new, practice what I know,
                and keep moving forward.
              </p>
              <a className="inline-link" href="#learning">
                Follow my learning journey <ArrowIcon />
              </a>
              <div className="about-location">
                <span className="location-symbol" aria-hidden="true">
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

        <section aria-labelledby="skills-title" className="skills section-dark" id="skills">
          <div className="section-shell">
            <SectionHeading
              description="The technologies and creative tools I’m learning and using."
              label="My toolkit"
              number="02"
              title="Growing through practice."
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

        <section
          aria-labelledby="projects-title"
          className="projects section-light"
          id="projects"
        >
          <div className="section-shell">
            <SectionHeading
              description="A selection of real website and design projects from my learning journey."
              label="Selected work"
              number="03"
              title="Learning by making."
              titleId="projects-title"
            />
            <ProjectCards />
          </div>
        </section>

        <section
          aria-labelledby="learning-title"
          className="learning section-light"
          id="learning"
        >
          <div className="section-shell learning-layout">
            <SectionHeading
              description="Learning is part of the work. Here’s where I’m building my foundation."
              label="Education & growth"
              number="04"
              title="A journey in progress."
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

        <ContactSection number="05" />
      </main>

      <footer className="site-footer">
        <a aria-label="Back to top" className="footer-mark" href="#home">
          N
        </a>
        <p>Designed and built with care by Nkazimulo Ncube.</p>
        <a className="back-top" href="#home">
          BACK TO TOP <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}
