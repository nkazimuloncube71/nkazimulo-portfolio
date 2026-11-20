import Link from "next/link";
import { ArrowIcon } from "../_components";

const links = [
  ["Home", "/"],
  ["About", "/About"],
  ["Skills", "/Skills"],
  ["Projects", "/Project"],
  ["Learning", "/Education"],
  ["CV", "/CV"],
  ["Contact", "/Contact"],
];

export default function Navbar() {
  return (
    <header className="site-header">
      <Link aria-label="Nkazimulo Ncube, home" className="wordmark" href="/">
        <span className="wordmark-mark">N</span>
        <span>
          Nkazimulo Ncube
          <small>SOFTWARE &amp; WEB DEVELOPER</small>
        </span>
      </Link>

      <nav aria-label="Main navigation" className="desktop-nav">
        {links.slice(1, -1).map(([label, href]) => (
          <Link href={href} key={href}>
            {label}
          </Link>
        ))}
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
          {links.map(([label, href]) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
      </details>
    </header>
  );
}
