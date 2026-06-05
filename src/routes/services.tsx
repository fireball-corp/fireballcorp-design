import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, Code, Server, Cloud, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SERVICES } from "@/lib/site-content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Fireball" },
      { name: "description", content: "Cybersecurity, DevSecOps, infrastructure, and PaaS engineering services." },
      { property: "og:title", content: "Services — Fireball" },
      { property: "og:description", content: "Cybersecurity, DevSecOps, infrastructure, and PaaS engineering services." },
    ],
  }),
  component: ServicesPage,
});

const ICONS = [Shield, Code, Server, Cloud];

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="border-b border-border bg-card/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">What We Build</p>
          <h1 className="mt-3 text-5xl font-bold md:text-6xl">Services</h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Security-first engineering across the modern stack — from Zero Trust architectures to cloud-agnostic platforms.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl space-y-6 px-6">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <article key={s.key} className="grid gap-6 rounded-lg border border-border bg-card p-8 transition-all hover:border-primary md:grid-cols-[auto_1fr] md:gap-10">
                <div className="flex h-16 w-16 items-center justify-center rounded-md bg-primary/10">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{s.title}</h2>
                  <p className="mt-3 text-muted-foreground">{s.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-border py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Have a mission in mind?</h2>
          <p className="mt-4 text-muted-foreground">Let's scope it together.</p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
