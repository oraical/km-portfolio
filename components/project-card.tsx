import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "./project-visual";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col gap-4">
      <ProjectVisual project={project} />
      <div>
        <p className="text-sm font-semibold text-muted">{project.category}</p>
        <h3 className="display mt-1 text-3xl">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">{project.title}</Link>
        </h3>
        <p className="prose-body mt-2">{project.tagline}</p>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
          {project.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 text-xs font-medium">{s}</li>)}
        </ul>
      </div>
    </article>
  );
}
