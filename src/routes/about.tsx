import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Fireball Corp" },
      { name: "description", content: "Fireball is a small-business technology and engineering partner delivering secure, adaptable solutions for complex, high-stakes missions." },
      { property: "og:title", content: "About — Fireball Corp" },
      { property: "og:description", content: "A small-business engineering partner for high-stakes missions." },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { k: "2020", v: "Founded" },
  { k: "30+ years", v: "Technology experience" },
  { k: "Agile", v: "Delivery approach" },
  { k: "Security", v: "By default" },
];

function AboutPage() {
  return (
    <PageShell>
      <section className="relative">
        <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-5xl px-6 pt-24 pb-16 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ember)] mb-4">About Fireball</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.05]">
            A small team. A <span className="text-gradient-ember">serious</span> mission.
          </h1>
          <p className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto">
            Founded in 2020, Fireball is a minority- and woman-owned small business that brings more than 30 years of technology experience to public-sector and complex enterprise challenges.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="ember-divider mb-16" />
        <div className="grid gap-12 md:grid-cols-2 items-start">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">How we operate</h2>
            <p className="text-muted-foreground leading-relaxed">
              We deliver secure, cloud-forward engineering for organizations operating in complex, high-stakes environments. We don't parachute in with slides — we embed, learn the mission, and build alongside our customers.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our work spans software engineering, cybersecurity, cloud and infrastructure, DevSecOps, enterprise platforms, systems integration, transformation and technical leadership. We combine disciplined delivery with the agility to explore new ideas and adapt to evolving needs.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden border border-border">
            {stats.map((s) => (
              <div key={s.k} className="bg-card p-8">
                <div className="text-3xl font-display font-bold text-gradient-ember">{s.k}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-2xl border border-border bg-card p-10 md:p-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Federal contracting information</h2>
          <div className="grid gap-6 md:grid-cols-2 font-mono text-sm">
            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-widest mb-2">CAGE Code</p>
              <p className="text-2xl">7S3M2</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-widest mb-2">UEI</p>
              <p className="text-2xl">M4UPMRU35N95</p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border grid gap-6 md:grid-cols-2"><div><h3 className="text-xl font-semibold mb-3">NAICS</h3><ul className="space-y-2 text-muted-foreground"><li>541511 — Custom Computer Programming Services</li><li>541512 — Computer Systems Design Services</li><li>541519 — Other Computer Related Services</li></ul></div><div><h3 className="text-xl font-semibold mb-3">Our brand ecosystem</h3><p className="text-muted-foreground mb-3">Fireball Corp is the technology and federal services brand within the T.A.M.I. Core ecosystem. The broader vision connects education, technology, and advocacy; Fireball focuses on engineering and mission delivery while retaining its own corporate identity.</p><a className="underline text-[var(--lavender)]" href="https://tamicore.com">Explore T.A.M.I. Core</a></div></div>
        </div>
      </section>
    </PageShell>
  );
}
