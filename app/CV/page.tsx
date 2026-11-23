import Link from "next/link";
import { cvFileUrl } from "../_data";

export default function CVPage() {
  return (
    <main className="min-h-screen bg-transparent px-5 py-8 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link
            className="flex items-center gap-3 text-sm font-medium"
            href="/"
          >
            <span className="grid size-9 place-items-center rounded-full border border-lime-300/35 font-serif text-lg text-lime-200">
              N
            </span>
            Nkazimulo Ncube
          </Link>
          <Link
            className="text-sm text-slate-400 transition hover:text-lime-200"
            href="/"
          >
            Back to portfolio
          </Link>
        </header>

        <section
          aria-labelledby="cv-title"
          className="flex flex-col gap-5 py-10 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-lime-200">
              Curriculum vitae
            </p>
            <h1
              className="mt-3 text-3xl font-medium tracking-[-0.05em] sm:text-4xl"
              id="cv-title"
            >
              Nkazimulo Ncube
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              View or download my CV as a PDF.
            </p>
          </div>
          <a
            className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-lime-300 px-5 text-sm font-semibold text-slate-950 transition hover:bg-lime-200 sm:self-auto"
            download="Nkazimulo-Ncube-CV.pdf"
            href={cvFileUrl}
          >
            Download CV <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section
          aria-label="Curriculum vitae PDF"
          className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.025]"
        >
          <iframe
            className="h-[72vh] min-h-[480px] w-full sm:h-[78vh]"
            src={cvFileUrl}
            title="Nkazimulo Ncube's CV"
          />
        </section>
        <p className="mt-4 text-sm text-slate-500">
          If the PDF does not appear,{" "}
          <a
            className="text-lime-200 underline decoration-lime-200/30 underline-offset-4 hover:text-lime-100"
            download="Nkazimulo-Ncube-CV.pdf"
            href={cvFileUrl}
          >
            download the CV
          </a>
          .
        </p>
      </div>
    </main>
  );
}
