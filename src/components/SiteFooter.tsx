import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-3 text-sm">
        <div>
          <Link to="/" aria-label="Fireball Corp home" className="inline-block mb-2"><img className="fireball-logo-dark w-[230px] h-auto" src="/brand/fireball-logo-dark-background.svg" alt="Fireball Corp." width="889" height="238"/><img className="fireball-logo-light w-[230px] h-auto" src="/brand/fireball-logo-light-background.svg" alt="Fireball Corp." width="889" height="238"/></Link>
          <p className="text-muted-foreground max-w-xs">
            Mission-driven technology. Engineered for impact.
          </p>
          <a href="https://tamicore.com" className="mt-4 inline-flex flex-col border-l-2 border-[var(--lavender)] pl-3 hover:underline"><span className="text-muted-foreground text-xs">Part of the brand ecosystem</span><span className="font-display font-bold tracking-wide text-[var(--lavender)]">T.A.M.I. Core</span></a>
        </div>
        <div className="space-y-1 text-muted-foreground">
          <p className="text-foreground font-medium mb-2">Contact</p>
          <p><a href="mailto:info@fireballcorp.com" className="hover:underline">info@fireballcorp.com</a></p>
          <p><a href="tel:+17036349327" className="hover:underline">(703) 634-9327</a></p>
        </div>
        <div className="space-y-1 text-muted-foreground">
          <p className="text-foreground font-medium mb-2">Identifiers</p>
          <p className="font-mono text-xs">CAGE: 7S3M2</p>
          <p className="font-mono text-xs">UEI: M4UPMRU35N95</p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
          <p>©2020–2027 Fireball Corp. All rights reserved.</p>
          <div className="flex flex-wrap gap-4"><a href="https://tamicore.com" className="hover:text-foreground">T.A.M.I. Core</a>
            <Link to="/services" className="hover:text-foreground">Services</Link>
            <Link to="/about" className="hover:text-foreground">About</Link>
            <Link to="/contact" className="hover:text-foreground">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
