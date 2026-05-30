import { CATEGORIES } from "@/lib/projects";

export function ServicesMarquee() {
  const items = [...CATEGORIES, ...CATEGORIES];
  return (
    <div className="relative overflow-hidden border-y border-border/50 bg-surface py-8">
      <div className="flex gap-12 animate-marquee whitespace-nowrap will-change-transform">
        {items.map((c, i) => (
          <span key={i} className="inline-flex items-center gap-12">
            <span className="font-display text-4xl md:text-6xl tracking-wide text-foreground/90">
              {c}
            </span>
            <span className="text-primary-glow text-2xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
