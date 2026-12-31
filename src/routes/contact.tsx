import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Mail, Phone, Globe, Send } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Fireball Corp" },
      { name: "description", content: "Get in touch with Fireball Corp. Email info@fireballcorp.com or call (703) 634-9327." },
      { property: "og:title", content: "Contact — Fireball Corp" },
      { property: "og:description", content: "Reach out about secure engineering, careers, or partnerships." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [prepared, setPrepared] = useState(false);

  return (
    <PageShell>
      <section className="relative">
        <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--ember)] mb-4">Contact</p>
          <h1 className="text-5xl md:text-6xl font-bold max-w-3xl leading-[1.05]">
            Let's <span className="text-gradient-ember">build</span> something that holds up.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">Direct</p>
            <ul className="space-y-4">
              <li className="flex items-center gap-4">
                <span className="h-10 w-10 rounded-md bg-card border border-border flex items-center justify-center">
                  <Mail className="h-4 w-4 text-[var(--ember)]" />
                </span>
                <a href="mailto:info@fireballcorp.com" className="hover:text-[var(--ember)] transition">info@fireballcorp.com</a>
              </li>
              <li className="flex items-center gap-4">
                <span className="h-10 w-10 rounded-md bg-card border border-border flex items-center justify-center">
                  <Phone className="h-4 w-4 text-[var(--ember)]" />
                </span>
                <a href="tel:+17036349327" className="hover:text-[var(--ember)] transition">(703) 634-9327</a>
              </li>
              <li className="flex items-center gap-4">
                <span className="h-10 w-10 rounded-md bg-card border border-border flex items-center justify-center">
                  <Globe className="h-4 w-4 text-[var(--ember)]" />
                </span>
                <a href="https://www.fireballcorp.com" className="hover:text-[var(--ember)] transition">fireballcorp.com</a>
              </li>
            </ul>
          </div>
          <div className="ember-divider" />
          <div className="font-mono text-xs space-y-2 text-muted-foreground">
            <p><span className="text-foreground">CAGE</span> 7S3M2</p>
            <p><span className="text-foreground">UEI</span> M4UPMRU35N95</p>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); const body = ["Name: " + data.get("name"), "Email: " + data.get("email"), "Organization: " + (data.get("org") || "Not specified"), "", String(data.get("message"))].join("\n"); window.location.href = "mailto:info@fireballcorp.com?subject=" + encodeURIComponent("Fireball Corp inquiry") + "&body=" + encodeURIComponent(body); setPrepared(true); }}
          className="lg:col-span-3 rounded-2xl border border-border bg-card p-8 md:p-10 space-y-6"
        >
          <p className="text-muted-foreground">Prepare a message for our team. This form opens your email application; you can also email us directly.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <Field label="Name" name="name" required />
            <Field label="Email" name="email" type="email" required />
          </div>
          <Field label="Organization" name="org" />
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-muted-foreground">Message</label>
            <textarea
              name="message" id="message"
              required
              rows={5}
              className="w-full rounded-md bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ember)] resize-none"
              placeholder="Tell us about the mission, system, or role you're interested in."
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium glow-ember hover:opacity-90 transition"
          >
            {prepared ? "Open email draft again" : "Open email draft"} <Send className="h-4 w-4" />
          </button>
          {prepared && (
            <p className="text-sm text-[var(--ember)]">Your email draft is ready in your email app. Review and send it there; nothing has been sent from this site.</p>
          )}
        </form>
      </section>
    </PageShell>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-medium text-muted-foreground">{label}</label>
      <input
        type={type}
        name={name} id={name}
        required={required}
        className="w-full rounded-md bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ember)]"
      />
    </div>
  );
}
