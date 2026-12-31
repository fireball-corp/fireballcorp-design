import { Link } from "@tanstack/react-router";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Capabilities" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  useEffect(() => {
    try { const next = localStorage.getItem("fireball-theme") === "light"; setLight(next); document.documentElement.dataset.theme = next ? "light" : "dark"; } catch {}
  }, []);
  function toggleTheme() {
    const next = !light; setLight(next); document.documentElement.dataset.theme = next ? "light" : "dark";
    try { localStorage.setItem("fireball-theme", next ? "light" : "dark"); } catch {}
  }
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/90 border-b border-border">
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between gap-4">
        <div className="shrink-0 flex items-center gap-3"><Link to="/" className="flex items-center gap-2 group" aria-label="Fireball Corp home" onClick={()=>setOpen(false)}>
          <img className="fireball-logo-dark w-[150px] sm:w-[190px] h-auto" src="/brand/fireball-logo-dark-background.svg" alt="Fireball Corp." width="889" height="238"/>
          <img className="fireball-logo-light w-[150px] sm:w-[190px] h-auto" src="/brand/fireball-logo-light-background.svg" alt="Fireball Corp." width="889" height="238"/>
        </Link><a href="https://tamicore.com" className="hidden xl:flex flex-col border-l border-border pl-3 text-xs leading-tight text-muted-foreground hover:text-foreground" aria-label="Explore the T.A.M.I. Core brand ecosystem"><span>Part of</span><span className="font-display text-sm font-semibold tracking-wide text-[var(--lavender)]">T.A.M.I. Core</span></a></div>
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1 text-sm">
          {links.map(l=><Link key={l.to} to={l.to} activeOptions={{exact:true}} activeProps={{className:"text-foreground bg-accent"}} inactiveProps={{className:"text-muted-foreground hover:text-foreground"}} className="px-4 py-2 rounded-md transition-colors">{l.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleTheme} title={light?"Switch to dark theme":"Switch to light theme"} aria-label={light?"Switch to dark theme":"Switch to light theme"} className="p-3 rounded-lg border border-border hover:bg-accent">{light?<Moon size={18}/>:<Sun size={18}/>}</button>
          <Link to="/contact" className="hidden lg:inline-flex items-center px-5 py-3 rounded-md text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition">Get in touch</Link>
          <button type="button" className="p-3 rounded-lg border border-border md:hidden" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="mobile-menu" onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
        </div>
      </div>
      {open&&<nav id="mobile-menu" aria-label="Mobile navigation" className="md:hidden px-6 pb-5 grid gap-2">{links.map(l=><Link key={l.to} to={l.to} onClick={()=>setOpen(false)} className="p-3 rounded-lg bg-card hover:bg-accent">{l.label}</Link>)}<a href="https://tamicore.com" className="p-3 rounded-lg border border-border text-[var(--lavender)] font-medium">T.A.M.I. Core ecosystem</a></nav>}
    </header>
  );
}
