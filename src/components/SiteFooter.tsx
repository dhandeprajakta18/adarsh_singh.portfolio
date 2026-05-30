import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <Link to="/" className="font-display text-3xl tracking-wider">
            ADARSH<span className="text-primary-glow">.</span>
          </Link>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Creative Designer &amp; Motion Artist. Available for select projects worldwide.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <Link to="/work" className="text-muted-foreground hover:text-foreground">Work</Link>
          <Link to="/services" className="text-muted-foreground hover:text-foreground">Services</Link>
          <Link to="/about" className="text-muted-foreground hover:text-foreground">About</Link>
          <Link to="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link>
        </div>

        <div className="text-sm">
          <p className="text-muted-foreground">Let's talk</p>
          <a href="mailto:hello@adarshsingh.design" className="text-foreground hover:text-primary-glow">
            hello@adarshsingh.design
          </a>
          <div className="mt-4 flex gap-4 text-muted-foreground">
            <a href="#" className="hover:text-foreground">Instagram</a>
            <a href="#" className="hover:text-foreground">Behance</a>
            <a href="#" className="hover:text-foreground">Dribbble</a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/50">
        <div className="mx-auto max-w-7xl px-6 py-5 text-xs text-muted-foreground flex justify-between">
          <span>© {new Date().getFullYear()} Adarsh Singh</span>
          <span>All rights reserved</span>
        </div>
      </div>
    </footer>
  );
}
