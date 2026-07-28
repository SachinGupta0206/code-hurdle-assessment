import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <section id="stories" className="section-pad container-max py-20">
      <p className="font-mono text-sm text-violet">05 · From people who cleared it</p>
      <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
        They stopped guessing what to practice next.
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="flex flex-col justify-between rounded-lg border border-slate-border bg-slate-surface p-6"
          >
            <blockquote className="text-sm leading-relaxed text-paper/90">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 border-t border-slate-border pt-4">
              <div className="text-sm font-medium">{t.name}</div>
              <div className="text-xs text-muted">{t.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
