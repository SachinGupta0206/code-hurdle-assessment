import { ArrowRight } from "lucide-react";

export function CtaSection() {
  return (
    <section id="cta" className="section-pad container-max py-24">
      <div className="rounded-xl border border-slate-border bg-slate-surface px-8 py-16 text-center sm:px-16">
        <p className="font-mono text-sm text-signal">{"// ready when you are"}</p>
        <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Your first hurdle takes ten minutes. Your first offer takes a track.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Start with the fundamentals track today — no credit card, no setup, just
          the next problem to solve.
        </p>
        <a
          href="#"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-signal px-8 py-3 font-medium text-ink transition-transform hover:scale-[1.02]"
        >
          Start free
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
