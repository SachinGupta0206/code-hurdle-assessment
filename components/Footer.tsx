const columns = [
  {
    title: "Product",
    links: ["Tracks", "Mock interviews", "Pricing", "Roadmap"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Contact"],
  },
  {
    title: "Resources",
    links: ["Blog", "Guides", "FAQ"],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-border">
      <div className="section-pad container-max grid grid-cols-2 gap-10 py-16 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <div className="flex items-center gap-2 font-display text-lg font-semibold">
            <span className="text-signal">{"</>"}</span>
            CodeHurdle
          </div>
          <p className="mt-3 text-sm text-muted">
            Structured prep for your first software engineering offer.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold">{col.title}</h4>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted transition-colors hover:text-paper">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="section-pad container-max flex flex-col gap-2 border-t border-slate-border py-6 text-xs text-muted sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} CodeHurdle. All rights reserved.</span>
        <span>Made for engineers who ship.</span>
      </div>
    </footer>
  );
}
