import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getProject, PROJECTS } from "@/lib/projects";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/work/$projectId")({
  loader: ({ params }) => {
    const project = getProject(params.projectId);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.project.title} — Adarsh Singh` },
            { name: "description", content: loaderData.project.description },
            { property: "og:title", content: `${loaderData.project.title} — Adarsh Singh` },
            { property: "og:description", content: loaderData.project.description },
            { property: "og:image", content: loaderData.project.image },
          ],
        }
      : {},
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="font-display text-6xl">Not found</h1>
        <Link to="/work" className="mt-4 inline-block text-primary-glow">Back to work</Link>
      </div>
    </div>
  ),
  errorComponent: () => (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <p className="text-muted-foreground">Something went wrong.</p>
    </div>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-24 pb-24">
        <article className="mx-auto max-w-6xl px-6">
          <Link to="/work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft size={16} /> Back to work
          </Link>

          <header className="mt-8">
            <p className="font-script text-2xl md:text-3xl text-primary-glow">{project.category}</p>
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl tracking-wide leading-[0.95] mt-2">
              {project.title}
            </h1>
          </header>

          <div className="mt-10 aspect-[16/10] overflow-hidden bg-surface">
            <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-10">
            <aside className="space-y-6 text-sm">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Client</p>
                <p className="mt-1 text-foreground">{project.client}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Year</p>
                <p className="mt-1 text-foreground">{project.year}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Scope</p>
                <ul className="mt-1 space-y-0.5 text-foreground">
                  {project.scope.map((s: string) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </aside>
            <div className="md:col-span-2">
              <p className="text-xl md:text-2xl leading-relaxed text-foreground/90">
                {project.description}
              </p>
            </div>
          </div>
        </article>

        <section className="border-t border-border/50 mt-24">
          <Link
            to="/work/$projectId"
            params={{ projectId: next.id }}
            className="group block py-16"
          >
            <div className="mx-auto max-w-6xl px-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Next project</p>
                <h2 className="font-display text-4xl md:text-6xl tracking-wide mt-2 group-hover:text-primary-glow transition-colors">
                  {next.title}
                </h2>
              </div>
              <ArrowUpRight size={48} className="text-muted-foreground group-hover:text-primary-glow transition-colors" />
            </div>
          </Link>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
