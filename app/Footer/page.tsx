import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link aria-label="Back to top" className="footer-mark" href="/">
        N
      </Link>
      <p>Designed and built with care by Nkazimulo Ncube.</p>
      <Link className="back-top" href="/">
        BACK TO TOP <span aria-hidden="true">↑</span>
      </Link>
    </footer>
  );
}
