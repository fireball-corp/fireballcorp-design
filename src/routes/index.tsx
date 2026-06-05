import { createFileRoute } from "@tanstack/react-router";
import { Shield, Cloud, Code, Server, Flame, ArrowRight, CheckCircle2, Mail } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fireball — Secure, Cloud-Forward Engineering" },
      { name: "description", content: "Cybersecurity, DevSecOps, and cloud engineering for mission-critical organizations." },
      { property: "og:title", content: "Fireball — Secure, Cloud-Forward Engineering" },
      { property: "og:description", content: "Cybersecurity, DevSecOps, and cloud engineering for mission-critical organizations." },
    ],
  }),
  component: Index,
});

const HERO_IMG = "https://images.squarespace-cdn.com/content/v1/694043cb41fb4566520c7d69/1770813724651-1HTN813ZOR02RRRFFDNW/unsplash-image-xU5Mqq0Chck.jpg";
const OPERATE_IMG = "https://images.squarespace-cdn.com/content/v1/694043cb41fb4566520c7d69/1770649319172-S3R3UHKJ15NJLXHDLJY8/unsplash-image-SYTO3xs06fU.jpg";
const BUILD1 = "https://images.squarespace-cdn.com/content/v1/694043cb41fb4566520c7d69/1770949248124-3I5EYYAV53UFLTO81CT6/unsplash-image-glRqyWJgUeY.jpg?format=1500w";
const BUILD2 = "https://images.squarespace-cdn.com/content/v1/694043cb41fb4566520c7d69/1771348250768-OCW6XZPVN0OWO6S4EWG4/unsplash-image-8zB4P0eafrs.jpg?format=2500w";
const BUILD3 = "https://images.squarespace-cdn.com/content/v1/694043cb41fb4566520c7d69/1771430140999-0PFITA2K2ELU1DOZJMOS/unsplash-image-rg1y72eKw6o.jpg?format=1500w";

const services = [
  {
    icon: Shield,
    title: "Cybersecurity Engineering",
    body: "Zero Trust approach aligned to NIST 800-207 — continuous verification, least-privilege access, and secure-by-default configurations protecting identities, endpoints, applications, and data.",
  },
  {
    icon: Code,
    title: "DevSecOps & Secure Automation",
    body: "Security built into delivery: cloud-agnostic pipelines, automation, and secure SDLC practices that reduce risk and enable faster, safer releases.",
  },
  {
    icon: Server,
    title: "Infrastructure & Full-Stack Development",
    body: "Mission infrastructure and full-stack development supporting reliable systems through disciplined planning, secure configurations, runbooks, and data protection.",
  },
  {
    icon: Cloud,
    title: "Platform as a Service (PaaS)",
    body: "Securely configured platforms that streamline workflows, manage data, and provide real-time visibility — improving decision-making and operational efficiency.",
  },
];

const buildHere = [
  "Security-first engineering supporting real-world missions.",
  "Small-business agility with hands-on technical leadership.",
  "Direct impact on decisions, delivery, and mission outcomes.",
  "Full-lifecycle experience to grow skills and technical depth.",
  "Collaborative teams focused on modern, secure solutions.",
];

const buildCards = [
  { img: BUILD1, title: "Security-First, Modern Engineering", body: "Security-by-design across cybersecurity, DevSecOps, cloud PaaS, and enterprise platforms using modern tools to solve real mission problems." },
  { img: BUILD2, title: "Flexible, Cloud-Agnostic Solutions", body: "A cloud-agnostic modernization approach lets teams design and deploy solutions that adapt to different environments and evolving mission needs." },
  { img: BUILD3, title: "End-to-End Mission Involvement", body: "From acquisition and configuration through development and sustainment, teams build well-rounded technical and operational expertise." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2">
            <Flame className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-widest">FIREBALL</span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium md:flex">
            <a href="#services" className="text-muted-foreground transition-colors hover:text-primary">Services</a>
            <a href="#why" className="text-muted-foreground transition-colors hover:text-primary">Why Us</a>
            <a href="#build" className="text-muted-foreground transition-colors hover:text-primary">Careers</a>
            <a href="#contact" className="text-muted-foreground transition-colors hover:text-primary">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-32">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              <Flame className="h-3 w-3" /> Secure Engineering
            </span>
            <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight md:text-6xl">
              Secure, cloud-forward engineering for <span className="text-primary">high-stakes missions</span>.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              We partner with organizations to modernize platforms, strengthen security posture, and build resilient digital foundations that scale with evolving mission needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#services" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                Explore Services <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:border-primary hover:text-primary">
                Get in Touch
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-primary/20 blur-3xl" />
            <img src={HERO_IMG} alt="Glass sphere capturing a sunset over the ocean" className="relative aspect-square w-full rounded-full object-cover shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Services / What We Build */}
      <section id="services" className="border-t border-border bg-card/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">What We Build</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Capabilities engineered for trust.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s) => (
              <div key={s.title} className="group rounded-lg border border-border bg-card p-8 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/10">
                <s.icon className="h-10 w-10 text-primary" />
                <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Fireball */}
      <section id="why" className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2">
          <div className="relative">
            <img src={OPERATE_IMG} alt="Team collaborating on laptops" className="aspect-square w-full rounded-full object-cover shadow-2xl" />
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

            <div className="mt-10 rounded-lg border-2 border-dashed border-primary/50 bg-primary/5 p-6">
              <h3 className="text-lg font-bold text-primary">What You'll Build Here</h3>
              <ul className="mt-4 space-y-2">
                {buildHere.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Build at Fireball */}
      <section id="build" className="border-t border-border bg-card/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Build at Fireball</p>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Work that makes an impact.</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {buildCards.map((c) => (
              <article key={c.title} className="group overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-primary">
                <div className="aspect-video overflow-hidden">
                  <img src={c.img} alt={c.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{c.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{c.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Flame className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-6 text-4xl font-bold md:text-5xl">Let's build what's next.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Whether you're modernizing a platform or strengthening your security posture, our team is ready to engineer secure, mission-ready solutions with you.
          </p>
          <a href="mailto:contact@fireballcorp.com" className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            <Mail className="h-5 w-5" /> Contact Us
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-primary" />
            <span className="font-bold tracking-widest text-foreground">FIREBALL</span>
          </div>
          <p>© {new Date().getFullYear()} Fireball. Secure engineering for the mission.</p>
        </div>
      </footer>
    </div>
  );
}
