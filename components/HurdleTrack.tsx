"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { journey } from "@/lib/content";

export function HurdleTrack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.4"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const scaleX = useTransform(progress, [0, 1], [0, 1]);

  return (
    <section className="section-pad container-max py-20" ref={ref}>
      <p className="font-mono text-sm text-violet">03 · The journey</p>
      <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
        Four hurdles. One straight line to an offer.
      </h2>

      <div className="relative mt-20">
        {/* Track base line */}
        <div className="absolute left-0 right-0 top-5 h-0.5 bg-slate-border" />
        {/* Filled progress line */}
        <motion.div
          style={{ scaleX, transformOrigin: "left" }}
          className="absolute left-0 right-0 top-5 h-0.5 bg-signal"
        />

        <ol className="relative grid grid-cols-2 gap-y-12 sm:grid-cols-4 sm:gap-y-0">
          {journey.map((stage, i) => (
            <li key={stage.label} className="flex flex-col items-start sm:items-center">
              <HurdleMarker index={i} progress={progress} total={journey.length} />
              <span className="mt-4 font-mono text-xs uppercase tracking-wide text-signal sm:text-center">
                {stage.label}
              </span>
              <span className="mt-1 max-w-[10rem] text-sm text-muted sm:text-center">
                {stage.detail}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function HurdleMarker({
  index,
  total,
  progress,
}: {
  index: number;
  total: number;
  progress: ReturnType<typeof useSpring>;
}) {
  const threshold = (index + 0.5) / total;
  const background = useTransform(progress, (v) =>
    v >= threshold ? "#FFB020" : "#161B24"
  );
  const border = useTransform(progress, (v) => (v >= threshold ? "#FFB020" : "#242B38"));

  return (
    <motion.div
      style={{ backgroundColor: background, borderColor: border }}
      className="flex h-10 w-10 items-center justify-center rounded-full border-2 font-mono text-sm font-medium text-ink"
    >
      <motion.span
        style={{ color: useTransform(progress, (v) => (v >= threshold ? "#0B0E14" : "#8A93A6")) }}
      >
        {index + 1}
      </motion.span>
    </motion.div>
  );
}
