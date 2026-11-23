import ContactForm from "./Contact/ContactForm";
import SiteChrome from "./SiteChrome";
import { cvFileUrl, projects, skillGroups } from "./_data";

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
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
  description: string;
}) {
  return (
    <div className="max-w-2xl" data-reveal>
      <p className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-lime-300">
        <span className="text-white/35">{number}</span>
        <span aria-hidden="true" className="h-px w-8 bg-lime-300/50" />
        {label}
      </p>
      <h2
        className="text-balance text-3xl font-medium tracking-[-0.055em] text-white sm:text-4xl md:text-5xl"
        id={titleId}
      >
        {title}
      </h2>
      <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
        {description}
      </p>
    </div>
  );
}

const projectAccents = [
  "from-lime-300/20 via-emerald-500/5",
  "from-sky-300/20 via-blue-500/5",
  "from-amber-300/20 via-orange-500/5",
  "from-fuchsia-300/20 via-violet-500/5",
  "from-cyan-300/20 via-sky-500/5",
  "from-rose-300/20 via-pink-500/5",
];

const learningTopics = [
  "TypeScript",
  "Next.js",
  "Accessible interfaces",
  "Git & collaboration",
];

const services = [
  {
    number: "01",
    title: "Website development",
    description:
      "Responsive, approachable websites built around your content, audience, and goals.",
    tags: ["Responsive design", "Frontend"],
  },
  {
    number: "02",
    title: "UI & visual design",
    description:
      "Clear page layouts and thoughtful interface details that make digital experiences easier to use.",
    tags: ["Wireframes", "Figma"],
  },
  {
    number: "03",
    title: "Digital solutions",
    description:
      "Practical web ideas for small businesses, schools, and community-focused projects.",
    tags: ["Web presence", "Prototypes"],
  },
];

export default function Home() {
  return (
    <>
      <SiteChrome />
      <main id="main-content" className="overflow-hidden">
        <section
          aria-labelledby="hero-title"
          className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden px-5 py-20 sm:px-8 lg:px-12"
          id="home"
        >
          <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
          <div aria-hidden="true" className="hero-glow absolute inset-0 -z-10" />
          <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="hero-intro" data-reveal>
              <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-slate-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime-300 opacity-35 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-lime-300" />
                </span>
                Aspiring software developer
              </p>
              <h1
                className="max-w-3xl text-balance text-[clamp(3.35rem,8vw,6.65rem)] font-medium leading-[0.96] tracking-[-0.075em] text-white"
                id="hero-title"
              >
                I build for the{" "}
                <span className="hero-highlight">curious.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
                I&apos;m Nkazimulo Ncube, an aspiring software and web developer
                from Lupane, Zimbabwe. I enjoy turning ideas into useful digital
                experiences and learning something new with every project.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-lime-300 px-5 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-lime-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-200"
                  href="#projects"
                >
                  Explore my work
                  <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium text-slate-200 transition hover:border-white/35 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-200"
                  href="#contact"
                >
                  Let&apos;s talk <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="inline-flex min-h-12 items-center gap-2 rounded-full px-3 text-sm font-medium text-slate-400 transition hover:text-lime-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-200"
                  download="Nkazimulo-Ncube-CV.pdf"
                  href={cvFileUrl}
                >
                  Download CV <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
                <span>Lupane, Zimbabwe</span>
                <span aria-hidden="true" className="size-1 rounded-full bg-lime-300/70" />
                <span>Web · Software · Design</span>
              </div>
            </div>

            <div className="hero-visual relative mx-auto w-full max-w-[500px]" data-reveal>
              <div aria-hidden="true" className="hero-orbit absolute inset-0" />
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d121b]/90 shadow-2xl shadow-black/40 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-rose-400/80" />
                    <span className="size-2.5 rounded-full bg-amber-300/80" />
                    <span className="size-2.5 rounded-full bg-lime-300/80" />
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">
                    nkazimulo.dev / journey
                  </span>
                  <span className="size-4" aria-hidden="true" />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="mb-8 flex items-start justify-between">
                    <div>
                      <p className="font-mono text-xs text-lime-300">
                        &lt;building /&gt;
                      </p>
                      <p className="mt-2 text-sm text-slate-400">
                        One idea at a time.
                      </p>
                    </div>
                    <span className="rounded-full border border-lime-300/20 bg-lime-300/[0.08] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-lime-200">
                      In progress
                    </span>
                  </div>
                  <div className="space-y-3 rounded-xl border border-white/[0.07] bg-black/20 p-5 font-mono text-xs leading-6 sm:p-6 sm:text-sm">
                    <p className="text-slate-500">
                      <span className="mr-3 text-slate-600">01</span>
                      <span className="text-violet-300">const</span>{" "}
                      <span className="text-sky-200">nextStep</span> ={" "}
                      <span className="text-amber-200">&quot;keep learning&quot;</span>;
                    </p>
                    <p className="text-slate-500">
                      <span className="mr-3 text-slate-600">02</span>
                      <span className="text-violet-300">while</span> (curious) {"{"}
                    </p>
                    <p className="pl-8 text-slate-500">
                      <span className="mr-3 text-slate-600">03</span>
                      build<span className="text-slate-300">()</span>;
                    </p>
                    <p className="pl-8 text-slate-500">
                      <span className="mr-3 text-slate-600">04</span>
                      learn<span className="text-slate-300">()</span>;
                    </p>
                    <p className="text-slate-500">
                      <span className="mr-3 text-slate-600">05</span>
                      {"}"}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["React", "JavaScript", "Python", "Figma"].map((item) => (
                      <span
                        className="rounded-md border border-white/[0.08] px-2.5 py-1.5 font-mono text-[10px] text-slate-400"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-3 hidden rounded-xl border border-white/10 bg-[#121923] px-4 py-3 shadow-xl sm:block md:-left-8">
                <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                  Current focus
                </p>
                <p className="mt-1 text-xs font-medium text-white">
                  Thoughtful web experiences
                </p>
              </div>
            </div>
          </div>
          <a
            aria-label="Scroll to about me"
            className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500 transition hover:text-lime-200 md:flex"
            href="#about"
          >
            <span className="h-8 w-px bg-gradient-to-b from-lime-300/70 to-transparent" />
            Scroll to explore
          </a>
        </section>

        <section
          aria-labelledby="about-title"
          className="relative border-y border-white/[0.06] bg-[#0b0f17]/55 px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
          id="about"
        >
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <SectionHeading
              description="A little about the person behind the keyboard."
              label="A bit about me"
              number="01"
              title="Curiosity is where my journey starts."
              titleId="about-title"
            />
            <div className="self-center" data-reveal>
              <p className="text-xl leading-8 tracking-[-0.025em] text-slate-100 sm:text-2xl sm:leading-9">
                I&apos;m an aspiring developer who enjoys turning ideas into
                useful, thoughtful digital experiences.
              </p>
              <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-base">
                I&apos;m developing my skills across frontend and backend
                development, web technologies, and UI/UX design. Building real
                projects helps me connect what I learn with the needs of
                people, schools, and communities.
              </p>
              <a
                className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-lime-200 transition hover:text-lime-100"
                href="#learning"
              >
                Follow my learning journey
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <div className="mt-10 flex items-center gap-4 border-t border-white/[0.08] pt-6">
                <span className="grid size-10 place-items-center rounded-full border border-lime-300/25 font-mono text-sm text-lime-200">
                  +
                </span>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
                    Based in
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    Lupane, Zimbabwe
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="skills-title"
          className="px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
          id="skills"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              description="The technologies and creative tools I’m learning and using."
              label="My toolkit"
              number="02"
              title="Growing through practice."
              titleId="skills-title"
            />
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {skillGroups.map((group) => (
                <article
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-lime-300/25 hover:bg-white/[0.045] sm:p-7"
                  data-reveal
                  key={group.number}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-slate-600">
                      {group.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="grid size-9 place-items-center rounded-full border border-white/10 text-lg text-lime-200 transition group-hover:rotate-45 group-hover:border-lime-300/30"
                    >
                      ↗
                    </span>
                  </div>
                  <h3 className="mt-7 text-xl font-medium tracking-tight text-white">
                    {group.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {group.summary}
                  </p>
                  <ul
                    aria-label={`${group.name} technologies`}
                    className="mt-6 flex flex-wrap gap-2"
                  >
                    {group.tools.map((tool) => (
                      <li
                        className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300"
                        key={tool}
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="projects-title"
          className="border-y border-white/[0.06] bg-[#0b0f17]/55 px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
          id="projects"
        >
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <SectionHeading
                description="A selection of website, development, and design projects from my learning journey."
                label="Selected work"
                number="03"
                title="Learning by making."
                titleId="projects-title"
              />
              <a
                className="group inline-flex w-fit items-center gap-2 pb-1 text-sm text-slate-300 transition hover:text-lime-200"
                href="https://github.com/nkazimuloncube71"
                rel="noreferrer"
                target="_blank"
              >
                More on GitHub
                <ArrowIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, index) => (
                <article
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d121b] transition duration-300 hover:-translate-y-1 hover:border-white/20"
                  data-reveal
                  key={project.name}
                >
                  <div
                    aria-hidden="true"
                    className={`project-art relative flex aspect-[1.75] items-center justify-center overflow-hidden bg-gradient-to-br ${projectAccents[index % projectAccents.length]} to-[#101722]`}
                  >
                    <span className="project-art-ring absolute size-40 rounded-full border border-white/10 transition duration-700 group-hover:scale-110" />
                    <span className="project-art-ring absolute size-28 rounded-full border border-white/10 transition duration-700 group-hover:scale-110" />
                    <span className="relative z-10 grid size-14 place-items-center rounded-2xl border border-white/15 bg-[#0b0f17]/65 font-mono text-lg text-white/85 shadow-2xl backdrop-blur">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
                      {project.type}
                    </span>
                    <span className="absolute right-4 top-4 size-1.5 rounded-full bg-lime-200/70 shadow-[0_0_16px_rgba(217,249,157,0.7)]" />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-lime-200/75">
                      Project {project.number}
                    </p>
                    <h3 className="mt-2 text-lg font-medium tracking-tight text-white">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {project.description}
                    </p>
                    {project.technologies.length > 0 && (
                      <ul
                        aria-label={`${project.name} technologies`}
                        className="mt-5 flex flex-wrap gap-1.5"
                      >
                        {project.technologies.map((technology) => (
                          <li
                            className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[10px] text-slate-300"
                            key={technology}
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-auto pt-6">
                      {project.viewUrl ? (
                        <a
                          aria-label={`View ${project.name}`}
                          className="group/link inline-flex items-center gap-2 text-sm font-medium text-slate-200 transition hover:text-lime-200"
                          href={project.viewUrl}
                          rel="noreferrer"
                          target="_blank"
                        >
                          View project
                          <ArrowIcon className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500">
                          More details coming soon
                        </span>
                      )}
                      {project.viewAccessNote && (
                        <p className="mt-2 text-xs text-slate-500">
                          {project.viewAccessNote}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="learning-title"
          className="px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
          id="learning"
        >
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <SectionHeading
              description="Learning is part of the work. Here’s where I’m building my foundation."
              label="Education & growth"
              number="04"
              title="A journey in progress."
              titleId="learning-title"
            />
            <div className="space-y-4">
              <article
                className="flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:gap-5 sm:p-6"
                data-reveal
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-lime-300/10 font-mono text-xs text-lime-200">
                  01
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-lime-200/80">
                      Current study
                    </p>
                    <span className="rounded-full border border-lime-300/20 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-lime-200">
                      In progress
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-medium text-white">
                    Software Engineering
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    PDC Uncommon.org <span className="px-1 text-slate-600">·</span>
                    One-year course
                  </p>
                </div>
              </article>
              <article
                className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:gap-5 sm:p-6"
                data-reveal
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 font-mono text-xs text-slate-300">
                  02
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-slate-500">
                    Online learning
                  </p>
                  <h3 className="mt-3 text-lg font-medium text-white">
                    Coursera course
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Certificate available to verify
                  </p>
                </div>
                <a
                  aria-label="Verify Coursera certificate"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 text-slate-300 transition hover:border-lime-300/30 hover:text-lime-200"
                  href="https://www.coursera.org/account/accomplishments/verify/ETWGIW9NW3PM"
                  rel="noreferrer"
                  target="_blank"
                >
                  <ArrowIcon className="size-4" />
                </a>
              </article>
              <div
                className="rounded-2xl border border-dashed border-white/10 p-5 sm:p-6"
                data-reveal
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-slate-500">
                  Exploring next
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {learningTopics.map((topic) => (
                    <li
                      className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-xs text-slate-300"
                      key={topic}
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="services-title"
          className="border-y border-white/[0.06] bg-[#0b0f17]/55 px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
          id="services"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              description="Small, useful digital experiences built with care and a collaborative mindset."
              label="How I can help"
              number="05"
              title="Good ideas deserve a thoughtful start."
              titleId="services-title"
            />
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {services.map((service) => (
                <article
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-lime-300/25 sm:p-7"
                  data-reveal
                  key={service.number}
                >
                  <p className="font-mono text-[10px] text-lime-200">
                    {service.number}
                  </p>
                  <h3 className="mt-6 text-xl font-medium tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 min-h-20 text-sm leading-7 text-slate-400">
                    {service.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <li
                        className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-slate-400"
                        key={tag}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="contact-title"
          className="relative px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
          id="contact"
        >
          <div aria-hidden="true" className="contact-glow absolute inset-0" />
          <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div data-reveal>
              <p className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-lime-300">
                <span className="text-white/35">06</span>
                <span aria-hidden="true" className="h-px w-8 bg-lime-300/50" />
                Get in touch
              </p>
              <h2
                className="max-w-lg text-balance text-4xl font-medium tracking-[-0.06em] text-white sm:text-5xl"
                id="contact-title"
              >
                Good things start with a conversation.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
                Have a question, feedback, or an opportunity to share? Send me
                a message and I&apos;ll get back to you.
              </p>
              <div className="mt-9 border-t border-white/[0.08] pt-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-slate-500">
                  Find me online
                </p>
                <a
                  className="mt-3 inline-flex items-center gap-2 text-sm text-slate-200 transition hover:text-lime-200"
                  href="https://github.com/nkazimuloncube71"
                  rel="noreferrer"
                  target="_blank"
                >
                  GitHub <ArrowIcon className="size-4" />
                </a>
              </div>
            </div>
            <div
              className="rounded-2xl border border-white/[0.08] bg-[#0d121b]/90 p-5 shadow-2xl shadow-black/20 sm:p-8"
              data-reveal
            >
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] bg-[#080b11]/75 px-5 py-7 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <a
            aria-label="Nkazimulo Ncube, back to top"
            className="flex items-center gap-3 text-sm font-medium text-white"
            href="#home"
          >
            <span className="grid size-8 place-items-center rounded-full border border-lime-300/30 font-serif text-lime-200">
              N
            </span>
            Nkazimulo Ncube
          </a>
          <p className="text-center text-xs text-slate-500">
            Designed and built with care by Nkazimulo Ncube.
          </p>
          <a
            className="inline-flex items-center gap-2 text-xs text-slate-400 transition hover:text-lime-200"
            href="#home"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
