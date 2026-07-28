import { faqs } from "@/lib/content";
import { Plus } from "lucide-react";

export function Faq() {
  return (
    <section id="faq" className="section-pad container-max py-20">
      <p className="font-mono text-sm text-violet">06 · Questions</p>
      <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
        Frequently asked questions
      </h2>

      <div className="mt-10 divide-y divide-slate-border border-y border-slate-border">
        {faqs.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium marker:content-none">
              {item.q}
              <Plus className="h-4 w-4 shrink-0 text-signal transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
