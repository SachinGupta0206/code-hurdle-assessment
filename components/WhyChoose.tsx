import { whyChoose } from "@/lib/content";

export function WhyChoose() {
  return (
    <section id="why" className="section-pad container-max py-20">
      <p className="font-mono text-sm text-violet">04 · Why CodeHurdle</p>
      <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
        Built around the interview, not around content volume.
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {whyChoose.map((item) => (
          <div key={item.title} className="border-t border-slate-border pt-6">
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
