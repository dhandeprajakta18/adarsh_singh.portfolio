import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServicesMarquee } from "@/components/Marquee";
import { PROJECTS } from "@/lib/projects";
import { useReveal } from "@/hooks/useReveal";
import { ArrowUpRight } from "lucide-react";
import hero from "@/assets/hero.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Adarsh Singh — Creative Designer & Motion Artist" },
      {
        name: "description",
        content:
          "Portfolio of Adarsh Singh — branding, packaging, social media, motion, web graphics, and 3D mockups.",
      },
      { property: "og:title", content: "Adarsh Singh — Creative Designer & Motion Artist" },
      { property: "og:description", content: "Selected work across branding, packaging, motion, and 3D." },
    ],
  }),
  component: Home,
});

function Home() {
  useReveal();
  const featured = PROJECTS.slice(0, 6);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        <img
          src={hero}
          alt="Adarsh Singh — Portfolio hero"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
        <div className="absolute inset-0 flex items-end pb-16 md:pb-24">
          <div className="mx-auto max-w-7xl w-full px-6">
            <p className="font-script text-2xl md:text-4xl text-foreground/90">
              Creative Designer &amp; Motion Artist
            </p>
            <h1 className="font-display text-6xl sm:text-8xl md:text-[10rem] leading-[0.9] tracking-wide text-foreground text-crimson-glow">
              ADARSH<br />SINGH
            </h1>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm uppercase tracking-widest hover:bg-primary-glow transition-colors"
              >
                View Work <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-foreground/40 px-6 py-3 text-sm uppercase tracking-widest hover:bg-foreground/10 transition-colors"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServicesMarquee />

      {/* Selected Work */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="flex items-end justify-between mb-12 reveal">
          <div>
            <p className="font-script text-2xl md:text-3xl text-primary-glow">Selected</p>
            <h2 className="font-display text-5xl md:text-7xl tracking-wide">WORK</h2>
          </div>
          <Link
            to="/work"
            className="hidden md:inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground"
          >
            All projects <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-10">
          {featured.map((p, i) => (
            <Link
              key={p.id}
              to="/work/$projectId"
              params={{ projectId: p.id }}
              className={`reveal group relative overflow-hidden bg-surface ${
                i % 3 === 0 ? "md:row-span-2" : ""
              }`}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 bg-gradient-to-t from-background via-background/70 to-transparent">
                <p className="text-xs uppercase tracking-widest text-primary-glow">{p.category}</p>
                <h3 className="font-display text-2xl md:text-3xl tracking-wide mt-1">{p.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="border-t border-border/50 bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <p className="font-script text-2xl md:text-3xl text-primary-glow">About</p>
            <h2 className="font-display text-5xl md:text-7xl tracking-wide mt-1">DESIGN WITH WEIGHT</h2>
          </div>
          <div className="reveal">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              I'm Adarsh — a creative designer and motion artist building bold visual systems for
              brands that don't want to look like anyone else. From identity to packaging to
              moving image, every piece is engineered for presence.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-widest hover:text-primary-glow"
            >
              More about me <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
