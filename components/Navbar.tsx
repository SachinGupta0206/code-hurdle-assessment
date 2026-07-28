import Link from "next/link";
import { nav } from "@/lib/content";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-border/60 bg-ink/80 backdrop-blur-md">
      <div className="container-max section-pad flex h-16 items-center justify-between">
        <Link href="#" className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
          <span className="text-signal">{"</>"}</span>
          CodeHurdle
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-paper"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#cta"
          className="rounded-md bg-signal px-4 py-2 text-sm font-medium text-ink transition-transform hover:scale-[1.03] focus-visible:scale-[1.03]"
        >
          Start free
        </a>
      </div>
    </header>
  );
}
