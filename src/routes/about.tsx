import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { IMAGES } from "@/lib/site-content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Fireball" },
      { name: "description", content: "How Fireball operates: secure, cloud-forward engineering for mission-critical organizations." },
      { property: "og:title", content: "About — Fireball" },
      { property: "og:description", content: "How Fireball operates: secure, cloud-forward engineering for mission-critical organizations." },
      { property: "og:image", content: IMAGES.operate },
    ],
  }),
  component: AboutPage,
});

const BUILD_HERE = [
  "Security-first engineering supporting real-world missions.",
  "Small-business agility with hands-on technical leadership.",
  "Direct impact on decisions, delivery, and mission outcomes.",
  "Full-lifecycle experience to grow skills and technical depth.",
  "Collaborative teams focused on modern, secure solutions.",
];

const CARDS = [
  { img: IMAGES.build1, title: "Security-First, Modern Engineering", body: "Security-by-design across cybersecurity, DevSecOps, cloud PaaS, and enterprise platforms using modern tools to solve real mission problems." },
  { img: IMAGES.build2, title: "Flexible, Cloud-Agnostic Solutions", body: "A cloud-agnostic modernization approach lets teams design and deploy solutions that adapt to different environments and evolving mission needs." },
  { img: IMAGES.build3, title: "End-to-End Mission Involvement", body: "From acquisition and configuration through development and sustainment, teams build well-rounded technical and operational expertise." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="border-b border-border bg-card/40 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">About Fireball</p>
            <h1 className="mt-3 text-5xl font-bold md:text-6xl">How we operate.</h1>
            <p className="mt-5 text-lg text-muted-foreground">
              Secure, cloud-forward engineering solutions for organizations operating in complex, high-stakes environments. We partner closely with our customers to modernize platforms, strengthen security posture, and build resilient digital foundations that scale.
            </p>
          </div>
          <img src={IMAGES.operate} alt="Team collaborating" className="aspect-square w-full rounded-full object-cover shadow-2xl" />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-lg border-2 border-dashed border-primary/50 bg-primary/5 p-8">
            <h2 className="text-2xl font-bold text-primary">What You'll Build Here</h2>
            <ul className="mt-6 space-y-3">
              {BUILD_HERE.map((b) => (
                <li key={b} className="flex items-start gap-3 text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold md:text-4xl">Build at Fireball</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {CARDS.map((c) => (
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
    </SiteLayout>
  );
}
