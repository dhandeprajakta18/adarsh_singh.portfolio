import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CATEGORIES } from "@/lib/projects";
import { useReveal } from "@/hooks/useReveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Adarsh Singh" },
      { name: "description", content: "Get in touch with Adarsh Singh for design and motion projects." },
      { property: "og:title", content: "Contact — Adarsh Singh" },
      { property: "og:description", content: "Let's build something worth looking at." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  useReveal();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-32 pb-24">
        <section className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-16">
          <div className="reveal">
            <p className="font-script text-2xl md:text-3xl text-primary-glow">Let's talk</p>
            <h1 className="font-display text-6xl md:text-8xl tracking-wide leading-[0.9]">
              GET IN<br />TOUCH
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-md">
              Tell me about your project, your timeline, or just say hi. I read every message.
            </p>
            <div className="mt-10 space-y-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Email</p>
                <a href="mailto:hello@adarshsingh.design" className="text-lg text-foreground hover:text-primary-glow">
                  hello@adarshsingh.design
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Elsewhere</p>
                <div className="mt-1 flex gap-4 text-foreground">
                  <a href="#" className="hover:text-primary-glow">Instagram</a>
                  <a href="#" className="hover:text-primary-glow">Behance</a>
                  <a href="#" className="hover:text-primary-glow">Dribbble</a>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="reveal space-y-6">
            <Field label="Name" name="name" />
            <Field label="Email" name="email" type="email" />
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Project Type</label>
              <select
                name="type"
                required
                className="mt-2 w-full bg-transparent border-b border-border text-foreground py-3 focus:outline-none focus:border-primary-glow"
                defaultValue=""
              >
                <option value="" disabled>Select one…</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground">Message</label>
              <textarea
                name="message"
                rows={5}
                required
                className="mt-2 w-full bg-transparent border-b border-border text-foreground py-3 focus:outline-none focus:border-primary-glow resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={sent}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-widest hover:bg-primary-glow transition-colors disabled:opacity-60"
            >
              {sent ? "Thanks — I'll reply soon" : "Send message"}
            </button>
          </form>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input
        type={type}
        name={name}
        required
        className="mt-2 w-full bg-transparent border-b border-border text-foreground py-3 focus:outline-none focus:border-primary-glow"
      />
    </div>
  );
}
