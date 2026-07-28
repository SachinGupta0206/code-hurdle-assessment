import { features } from "@/lib/content";

export function Features() {
  return (
    <section id="features" className="section-pad container-max py-20">
      <p className="font-mono text-sm text-violet">02 · Key features</p>
      <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
        Everything you need, nothing you have to piece together yourself.
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-slate-border bg-slate-border sm:grid-cols-2">
        {features.map((feature) => (
          <div key={feature.title} className="bg-ink p-8 transition-colors hover:bg-slate-surface">
            <h3 className="text-lg font-semibold">{feature.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{feature.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
