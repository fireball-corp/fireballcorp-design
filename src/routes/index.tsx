import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import heroOrb from "@/assets/hero-orb.jpg";
import collab from "@/assets/collab.jpg";
import { CheckCircle2 } from "lucide-react";
import { capabilities } from "@/lib/capabilities";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fireball Corp — Mission-Driven Technology" },
      { name: "description", content: "Fireball Corp is the technology and federal services brand within the T.A.M.I. Core ecosystem, offering mission-driven software, cybersecurity, cloud and automation." },
      { property: "og:title", content: "Fireball Corp — Mission-Driven Technology" },
      { property: "og:description", content: "Mission-driven technology and engineering for complex environments." },
    ],
  }),
  component: Index,
});

const services = capabilities;

const principles = [
  "Security-first engineering supporting real-world missions",
  "Small-business agility with hands-on technical leadership",
  "Direct impact on decisions, delivery and mission outcomes",
  "Full-lifecycle experience to grow skills and technical depth",
  "Collaborative, realistic teams focused on modern, secure solutions",
];

function Index() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-[var(--ember)] opacity-20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Woman-owned • Minority-owned • Small business
            </div>
            <a href="https://tamicore.com" className="flex w-fit items-center gap-2 text-sm font-medium text-[var(--lavender)] hover:underline"><span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true"/> Part of the T.A.M.I. Core brand ecosystem</a>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
              Mission-driven technology.{" "}
              <span className="text-gradient-ember">Engineered for impact.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Fireball brings strategy, software, security, infrastructure and intelligent automation together to solve complex problems for public-sector and enterprise organizations.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium glow-ember hover:opacity-90 transition"
              >
                Explore our capabilities
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-border bg-card/50 hover:bg-accent transition font-medium"
              >
                Partner with Fireball
              </Link>
            </div>
            <div className="flex gap-8 pt-6 text-xs font-mono text-muted-foreground">
              <div><span className="text-foreground">CAGE</span> · 7S3M2</div>
              <div><span className="text-foreground">UEI</span> · M4UPMRU35N95</div>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-[var(--ember)]/30 to-transparent blur-2xl" />
            <img
              src={heroOrb}
              alt="A glass sphere capturing a sunset over the ocean — a metaphor for clarity and reflection"
              width={1600}
              height={1024}
              className="relative rounded-2xl border border-border shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* BRAND ECOSYSTEM */}
      <section className="relative border-y border-border bg-card/60">
        <div className="mx-auto max-w-7xl px-6 py-10 md:py-12 grid md:grid-cols-[1fr_2fr_auto] gap-6 items-center">
          <div className="border-l-2 border-[var(--lavender)] pl-5">
            <p className="text-sm text-muted-foreground mb-1">Our brand ecosystem</p>
            <p className="font-display text-3xl font-bold tracking-tight text-[var(--lavender)]">T.A.M.I. Core<span className="text-[var(--ember)]">.</span></p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold mb-2">One vision. Technology that makes it real.</h2>
            <p className="text-muted-foreground leading-relaxed">Fireball is the technology and federal services brand within the T.A.M.I. Core ecosystem. We translate ideas into secure, practical solutions that connect people, processes, and technology.</p>
          </div>
          <a href="https://tamicore.com" className="justify-self-start rounded-md border border-[var(--lavender)] px-5 py-3 font-medium text-[var(--lavender)] hover:bg-accent transition">Explore T.A.M.I. Core</a>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--ember)] mb-3">What we build</p>
              <h2 className="text-4xl md:text-5xl font-bold max-w-2xl">
                From strategy to systems. Beyond any single platform.
              </h2>
            </div>
            <Link to="/services" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1">
              Explore services
            </Link>
          </div>
          <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3 rounded-2xl overflow-hidden border border-border">
            {services.map((s) => (
              <div key={s.title} className="bg-card p-8 md:p-10 group hover:bg-accent/40 transition">
                <s.icon className="h-8 w-8 text-[var(--ember)] mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE OPERATE */}
      <section className="relative py-24 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <img
              src={collab}
              alt="Engineers collaborating in a secure operations environment"
              width={1400}
              height={900}
              loading="lazy"
              className="rounded-2xl border border-border"
            />
            <div className="absolute -bottom-6 -right-6 hidden md:block bg-card border border-border rounded-xl p-5 max-w-xs shadow-2xl">
              <p className="font-mono text-xs text-[var(--ember)] mb-1">// principle</p>
              <p className="text-sm">Security is a default — never an afterthought.</p>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ember)]">How we operate</p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              From complex requirements to resilient results.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We work alongside customers to understand their objectives, design for security and accessibility, and deliver technology that can evolve with their needs.
            </p>
            <ul className="grid gap-3 pt-2">
              {["Discover and define the right solution", "Design, engineer and secure the delivery", "Integrate, sustain and improve"].map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ember)]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CAREERS / WHAT YOU'LL BUILD */}
      <section className="relative py-24 border-t border-border">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ember)] mb-3">What you'll build here</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              A place for engineers who want their work to <span className="text-gradient-ember">matter</span>.
            </h2>
          </div>
          <ul className="grid gap-4 md:grid-cols-2 mt-12">
            {principles.map((p) => (
              <li key={p} className="flex items-start gap-3 p-6 rounded-xl border border-border bg-card">
                <CheckCircle2 className="h-5 w-5 text-[var(--ember)] mt-0.5 shrink-0" strokeWidth={2} />
                <span className="text-foreground/90">{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium glow-ember hover:opacity-90 transition"
            >
              Build at Fireball
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
