"use client";

import { useEffect, useState } from "react";

const navigation = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "learning", label: "Learning" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export default function SiteChrome() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const sectionIds = ["home", ...navigation.map((item) => item.id)];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (!motionPreference.matches) {
      document.documentElement.dataset.motionReady = "true";
    }

    const revealObserver =
      !motionPreference.matches && "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries, observer) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                  observer.unobserve(entry.target);
                }
              });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
          )
        : null;

    revealElements.forEach((element) => {
      if (revealObserver) {
        revealObserver.observe(element);
      } else {
        element.classList.add("is-visible");
      }
    });

    function updateScrollState() {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
          : 0;
      document.documentElement.style.setProperty(
        "--scroll-progress",
        String(progress),
      );
      setShowBackToTop(window.scrollY > 560);

      const marker = Math.min(180, window.innerHeight * 0.32);
      let currentSection = "home";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) {
          currentSection = section.id;
        }
      });
      setActiveSection((previous) =>
        previous === currentSection ? previous : currentSection,
      );
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      window.removeEventListener("keydown", handleKeyDown);
      revealObserver?.disconnect();
      delete document.documentElement.dataset.motionReady;
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <a
        className="sr-only fixed left-4 top-4 z-[70] rounded-lg bg-lime-300 px-4 py-3 text-sm font-semibold text-slate-950 focus:not-sr-only"
        href="#main-content"
      >
        Skip to content
      </a>
      <div aria-hidden="true" className="scroll-progress" />
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#080b11]/85 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            aria-label="Nkazimulo Ncube, home"
            className="group flex items-center gap-3"
            href="#home"
            onClick={closeMenu}
          >
            <span className="grid size-9 place-items-center rounded-full border border-lime-300/35 font-serif text-lg text-lime-200 transition group-hover:bg-lime-300/10">
              N
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-tight">
                Nkazimulo Ncube
              </span>
              <span className="mt-0.5 block font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500">
                Software &amp; web developer
              </span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <a
                aria-current={
                  activeSection === item.id ? "location" : undefined
                }
                className={`rounded-full px-3 py-2 text-xs transition ${
                  activeSection === item.id
                    ? "bg-white/[0.08] text-lime-200"
                    : "text-slate-400 hover:text-white"
                }`}
                href={`#${item.id}`}
                key={item.id}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="grid size-10 place-items-center rounded-full border border-white/10 text-slate-200 transition hover:border-lime-300/30 hover:text-lime-200 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span className="flex w-4 flex-col gap-1.5">
              <span
                className={`h-px w-full bg-current transition ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-full bg-current transition ${
                  menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className={`absolute inset-x-0 top-full border-b border-white/10 bg-[#0b0f17]/95 px-5 py-3 shadow-2xl backdrop-blur-xl transition duration-200 sm:px-8 lg:hidden ${
            menuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0"
          }`}
          id="mobile-navigation"
        >
          {navigation.map((item) => (
            <a
              aria-current={activeSection === item.id ? "location" : undefined}
              className={`block border-b border-white/[0.06] py-3.5 text-sm transition last:border-0 ${
                activeSection === item.id
                  ? "text-lime-200"
                  : "text-slate-300 hover:text-white"
              }`}
              href={`#${item.id}`}
              key={item.id}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <button
        aria-label="Back to top"
        className={`fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-full border border-white/15 bg-[#111722]/90 text-lg text-lime-200 shadow-xl backdrop-blur transition duration-200 hover:-translate-y-1 hover:border-lime-300/40 sm:bottom-7 sm:right-7 ${
          showBackToTop
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-2 opacity-0"
        }`}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "auto"
              : "smooth",
          })
        }
        tabIndex={showBackToTop ? 0 : -1}
        type="button"
      >
        ↑
      </button>
    </>
  );
}
