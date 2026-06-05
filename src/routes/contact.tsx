import { createFileRoute } from "@tanstack/react-router";
import { Flame, Mail, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Fireball" },
      { name: "description", content: "Get in touch with Fireball to scope your next secure engineering project." },
      { property: "og:title", content: "Contact — Fireball" },
      { property: "og:description", content: "Get in touch with Fireball to scope your next secure engineering project." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Flame className="mx-auto h-12 w-12 text-primary" />
          <h1 className="mt-6 text-5xl font-bold md:text-6xl">Let's build what's next.</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
            Whether you're modernizing a platform or strengthening your security posture, our team is ready to engineer secure, mission-ready solutions with you.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-5xl gap-6 px-6 md:grid-cols-2">
          <a href="mailto:contact@fireballcorp.com" className="group rounded-lg border border-border bg-card p-8 transition-all hover:border-primary">
            <Mail className="h-8 w-8 text-primary" />
            <h2 className="mt-5 text-xl font-bold">Email</h2>
            <p className="mt-2 text-muted-foreground group-hover:text-primary">contact@fireballcorp.com</p>
          </a>
          <div className="rounded-lg border border-border bg-card p-8">
            <MapPin className="h-8 w-8 text-primary" />
            <h2 className="mt-5 text-xl font-bold">Headquarters</h2>
            <p className="mt-2 text-muted-foreground">Engineering secure systems for mission-critical work, nationwide.</p>
          </div>
        </div>

        <form className="mx-auto mt-12 max-w-3xl space-y-4 rounded-lg border border-border bg-card p-8 px-6">
          <div className="grid gap-4 md:grid-cols-2">
            <input className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" placeholder="Your name" />
            <input type="email" className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" placeholder="Email address" />
          </div>
          <input className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" placeholder="Organization" />
          <textarea rows={5} className="w-full rounded-md border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" placeholder="Tell us about your mission..." />
          <button type="button" className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            Send Message
          </button>
        </form>
      </section>
    </SiteLayout>
  );
}
