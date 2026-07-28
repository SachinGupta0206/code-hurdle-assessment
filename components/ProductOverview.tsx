export function ProductOverview() {
  return (
    <section id="product" className="section-pad container-max py-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <p className="font-mono text-sm text-violet">01 · What CodeHurdle is</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            One track, from your first line of code to your first offer.
          </h2>
        </div>
        <p className="max-w-xl text-lg text-muted">
          Most prep is scattered across a problem list, a course, and a separate
          mock-interview booking. CodeHurdle sequences all three into a single track,
          so every problem you solve and every mock round you take builds directly on
          the last — instead of restarting from zero every time.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {[
          { stat: "120+", label: "sequenced hurdles across core patterns" },
          { stat: "45 min", label: "average timed mock interview round" },
          { stat: "1", label: "dashboard that shows what's actually ready" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-slate-border bg-slate-surface p-6"
          >
            <div className="font-mono text-3xl font-semibold text-signal">{item.stat}</div>
            <p className="mt-2 text-sm text-muted">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
