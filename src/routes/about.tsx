import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useReveal } from "@/hooks/useReveal";
import portrait from "@/assets/about-portrait.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Adarsh Singh" },
      { name: "description", content: "Adarsh Singh is a creative designer and motion artist." },
      { property: "og:title", content: "About — Adarsh Singh" },
      { property: "og:description", content: "A short story about how I work." },
    ],
  }),
  component: AboutPage,
});

const STATS = [
  { n: "6+", l: "Years" },
  { n: "80+", l: "Projects" },
  { n: "40+", l: "Clients" },
  { n: "12", l: "Countries" },
];

const TOOLS = ["Figma", "Illustrator", "Photoshop", "After Effects", "Cinema 4D", "Blender", "InDesign"];

function AboutPage() {
  useReveal();
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-32 pb-24">
        <section className="mx-auto max-w-7xl px-6 grid md:grid-cols-5 gap-12 items-start">
          <div className="md:col-span-2 reveal">
            <div className="aspect-[4/5] overflow-hidden bg-surface">
              <img src={portrait} alt="Adarsh Singh portrait" className="h-full w-full object-cover" />
            </div>
          </div>
          <div className="md:col-span-3 reveal">
            <p className="font-script text-2xl md:text-3xl text-primary-glow">Hello</p>
            <h1 className="font-display text-5xl md:text-7xl tracking-wide leading-[0.95]">
              I'M ADARSH SINGH
            </h1>
            <div className="mt-8 space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a creative designer and motion artist based in India, working with brands,
                studios, and founders around the world. My work lives at the intersection of
                identity, motion, and three-dimensional craft.
              </p>
              <p>
                I believe design should feel as good as it looks — that the small details
                (a kerning pair, a frame of easing, a fold on a box) are what separate
                competent work from work that endures.
              </p>
              <p>
                When I'm not designing, I'm shooting on film, studying type history, or
                trying to make my coffee taste better.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 mt-24 border-t border-border/50 pt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <div key={s.l} className="reveal">
              <p className="font-display text-5xl md:text-7xl tracking-wide text-primary-glow">{s.n}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </section>

        <section className="mx-auto max-w-7xl px-6 mt-24 grid md:grid-cols-2 gap-12">
          <div className="reveal">
            <p className="text-xs uppercase tracking-widest text-primary-glow">Toolkit</p>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide mt-2">Tools of the trade</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {TOOLS.map((t) => (
                <span key={t} className="px-4 py-2 text-sm border border-border text-foreground/80">{t}</span>
              ))}
            </div>
          </div>
          <div className="reveal">
            <p className="text-xs uppercase tracking-widest text-primary-glow">Approach</p>
            <h2 className="font-display text-4xl md:text-5xl tracking-wide mt-2">Slow, then fast.</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Every project starts with a long conversation. Once the direction is right, the
              execution moves quickly — because the hard thinking is already done.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-widest hover:text-primary-glow"
            >
              Work with me →
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
