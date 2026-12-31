import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { capabilities } from "@/lib/capabilities";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Fireball Corp" },
      { name: "description", content: "Software, security, infrastructure, integration, digital experience, automation and technology strategy for mission-critical environments." },
      { property: "og:title", content: "Services — Fireball Corp" },
      { property: "og:description", content: "Technology engineering from strategy to sustainment." },
    ],
  }),
  component: ServicesPage,
});

const services = capabilities;

function ServicesPage() {
  return (
    <PageShell>
      <section className="relative">
        <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ember)] mb-4">Services</p>
          <h1 className="text-5xl md:text-6xl font-bold max-w-3xl leading-[1.05]">
            Full-spectrum technology. <span className="text-gradient-ember">One mission at a time.</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            Nine complementary practice areas. One philosophy: solve the right problem, build securely, and deliver lasting value.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 grid gap-8 md:grid-cols-2">
        {services.map((s) => (
          <article key={s.title} className="relative p-8 md:p-10 rounded-2xl border border-border bg-card overflow-hidden group">
            <s.icon className="h-9 w-9 text-[var(--ember)] mb-6" strokeWidth={1.5} />
            <h2 className="text-2xl font-semibold mb-3">{s.title}</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">{s.desc}</p>
            <ul className="space-y-2 text-sm">
              {s.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[var(--ember)]" />
                  {b}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-2xl border border-border p-10 md:p-16 bg-gradient-to-br from-card to-background relative overflow-hidden">
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[var(--ember)]/20 blur-3xl" />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Have a mission in mind?</h2>
            <p className="text-muted-foreground mb-8">Tell us about the mission, the challenge and the desired outcome. Let’s explore the right approach together.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium glow-ember">
              Start a conversation
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
