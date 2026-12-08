import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);
  return (
    <section className="mx-auto max-w-6xl px-5 pt-28" aria-labelledby="projects-h">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="projects-h" className="display text-4xl sm:text-6xl">Tools I have built</h2>
        <Link href="/projects" className="font-semibold underline underline-offset-4">All projects</Link>
      </div>
      <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
        {featured.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </section>
  );
}
