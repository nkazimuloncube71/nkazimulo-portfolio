import Image from "next/image";
import Navbar from "../Navbar/page";
import Footer from "../Footer/page";
import { ArrowIcon } from "../_components";

export default function HeroPage() {
  return (
    <>
      <Navbar />
      <main>
        <section aria-labelledby="hero-title" className="hero hero-route" id="home">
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
              backend, and UI/UX design through real projects.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="/About">
                A little about me <ArrowIcon />
              </a>
              <a className="text-link" href="/Contact">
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
        </section>
      </main>
      <Footer />
    </>
  );
}
