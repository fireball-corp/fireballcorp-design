import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flame, Shield, Code, Server, Cloud, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { IMAGES, SERVICES } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fireball — Secure, Cloud-Forward Engineering" },
      { name: "description", content: "Cybersecurity, DevSecOps, and cloud engineering for mission-critical organizations." },
      { property: "og:title", content: "Fireball — Secure, Cloud-Forward Engineering" },
      { property: "og:description", content: "Cybersecurity, DevSecOps, and cloud engineering for mission-critical organizations." },
      { property: "og:image", content: IMAGES.hero },
    ],
  }),
  component: Index,
});

const ICONS = [Shield, Code, Server, Cloud];

function Index() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-32">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <Flame className="h-3 w-3" /> Secure Engineering
            </span>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] md:text-6xl">
              Secure, cloud-forward engineering for <span className="text-primary">high-stakes missions</span>.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              We partner with organizations to modernize platforms, strengthen security posture, and build resilient digital foundations that scale with evolving mission needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/services" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                Explore Services <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 font-semibold transition-colors hover:border-primary hover:text-primary">
                Get in Touch
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-primary/20 blur-3xl" />
            <img src={IMAGES.hero} alt="Glass sphere capturing a sunset over the ocean" className="relative aspect-square w-full rounded-full object-cover shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="border-t border-border bg-card/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">What We Build</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Capabilities engineered for trust.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES.map((s, i) => {
              const Icon = ICONS[i];
              return (
                <div key={s.key} className="group rounded-lg border border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/10">
                  <Icon className="h-10 w-10 text-primary" />
                  <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-muted-foreground">{s.body}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-10">
            <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              See all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2">
          <div>
            <img src={IMAGES.operate} alt="Team collaborating on laptops" className="aspect-square w-full rounded-full object-cover shadow-2xl" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Why Fireball</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">How we operate.</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Secure, cloud-forward engineering solutions for organizations operating in complex, high-stakes environments.
            </p>
            <ul className="mt-6 space-y-3">
              {["Modernize platforms", "Strengthen security posture", "Build resilient digital foundations that scale"].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              Learn more about us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
