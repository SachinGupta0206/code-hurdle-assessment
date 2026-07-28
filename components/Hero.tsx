"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Hero() {
  return (
    <section className="section-pad container-max grid grid-cols-1 items-center gap-12 pb-20 pt-16 md:pt-24 lg:grid-cols-2 lg:gap-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="mb-4 font-mono text-sm text-signal">{"// aspiring SWE → job-ready"}</p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Clear every hurdle between you and your first offer.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-muted">
          CodeHurdle sequences data structures, interview practice, and live mock
          rounds into one track — so you always know exactly what to work on next.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#cta"
            className="group inline-flex items-center justify-center gap-2 rounded-md bg-signal px-6 py-3 font-medium text-ink transition-transform hover:scale-[1.02]"
          >
            Start practicing free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#product"
            className="inline-flex items-center justify-center rounded-md border border-slate-border px-6 py-3 font-medium text-paper transition-colors hover:border-muted"
          >
            See how it works
          </a>
        </div>

        <div className="mt-8 flex items-center gap-2 text-sm text-muted">
          <CheckCircle2 className="h-4 w-4 text-signal" />
          No credit card required to start your first track
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        className="overflow-hidden rounded-xl border border-slate-border bg-slate-surface shadow-2xl shadow-black/40"
      >
        <div className="flex items-center gap-2 border-b border-slate-border bg-ink/60 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
          <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
          <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
          <span className="ml-3 font-mono text-xs text-muted">hurdle_07_two_sum.ts</span>
        </div>

        <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-relaxed text-paper/90">
{`function twoSum(nums: number[], target: number) {
  const seen = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need)!, i];
    }
    seen.set(nums[i], i);
  }

  return [];
}`}
        </pre>

        <div className="flex items-center justify-between border-t border-slate-border px-4 py-3">
          <span className="font-mono text-xs text-signal">✓ All test cases passed</span>
          <span className="font-mono text-xs text-muted">O(n) time · O(n) space</span>
        </div>
      </motion.div>
    </section>
  );
}
