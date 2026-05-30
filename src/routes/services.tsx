import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useReveal } from "@/hooks/useReveal";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Adarsh Singh" },
      { name: "description", content: "Branding, packaging, social media, motion, web graphics, and 3D mockups." },
      { property: "og:title", content: "Services — Adarsh Singh" },
      { property: "og:description", content: "Six disciplines, one creative direction." },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  { n: "01", title: "Branding", body: "Identity systems, wordmarks, and brand guidelines built to last beyond a launch cycle." },
  { n: "02", title: "Packaging", body: "Structural and surface design for premium product experiences — from concept to print-ready file." },
  { n: "03", title: "Social Media", body: "Editorial post templates, campaign systems, and content directions for brands with a point of view." },
  { n: "04", title: "Motion", body: "Logo animations, kinetic typography, and short-form motion for product launches and reels." },
  { n: "05", title: "Web Graphics", body: "Hero illustrations, sectional artwork, and asset systems tuned for retina and mobile." },
  { n: "06", title: "3D Mockups", body: "Photoreal product renders and abstract 3D forms — Blender, Cinema 4D, custom lighting." },
];

function ServicesPage() {
  useReveal();
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-32 pb-24">
        <section className="mx-auto max-w-7xl px-6">
          <p className="font-script text-2xl md:text-3xl text-primary-glow">What I do</p>
          <h1 className="font-display text-6xl md:text-8xl tracking-wide">SERVICES</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Six disciplines. One creative direction. Engage on a single project or partner across the full system.
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-6 mt-16 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article key={s.n} className="reveal bg-background p-8 md:p-10 hover:bg-surface transition-colors">
              <p className="text-xs uppercase tracking-widest text-primary-glow">{s.n}</p>
              <h2 className="font-display text-4xl md:text-5xl tracking-wide mt-3">{s.title}</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">{s.body}</p>
            </article>
          ))}
        </section>

        <section className="mx-auto max-w-7xl px-6 mt-24 border-t border-border/50 pt-16 flex flex-wrap gap-6 items-center justify-between">
          <h2 className="font-display text-4xl md:text-6xl tracking-wide">Have a project in mind?</h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-widest hover:bg-primary-glow transition-colors"
          >
            Start a project <ArrowUpRight size={16} />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
