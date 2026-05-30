import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CATEGORIES, PROJECTS, type Category } from "@/lib/projects";
import { useReveal } from "@/hooks/useReveal";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Adarsh Singh" },
      { name: "description", content: "Selected projects across branding, packaging, social, motion, web, and 3D." },
      { property: "og:title", content: "Work — Adarsh Singh" },
      { property: "og:description", content: "Selected projects by Adarsh Singh." },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  useReveal();
  const [filter, setFilter] = useState<Category | "All">("All");
  const items = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-32 pb-24">
        <section className="mx-auto max-w-7xl px-6">
          <p className="font-script text-2xl md:text-3xl text-primary-glow">Selected</p>
          <h1 className="font-display text-6xl md:text-8xl tracking-wide">WORK</h1>

          <div className="mt-10 flex flex-wrap gap-2">
            {(["All", ...CATEGORIES] as const).map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 text-xs uppercase tracking-widest border transition-colors ${
                  filter === c
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/50"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <Link
                key={p.id}
                to="/work/$projectId"
                params={{ projectId: p.id }}
                className="reveal group block bg-surface overflow-hidden"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs uppercase tracking-widest text-primary-glow">{p.category}</p>
                  <h3 className="font-display text-2xl tracking-wide mt-1">{p.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{p.client} · {p.year}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
