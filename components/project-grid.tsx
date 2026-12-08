"use client";
import { useState } from "react";
import { projectCategories, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./project-card";
import { cn } from "@/lib/utils";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [cat, setCat] = useState<"All" | ProjectCategory>("All");
  const shown = cat === "All" ? projects : projects.filter((p) => p.category === cat);
  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
        {projectCategories.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn("h-11 rounded-full border border-line px-5 text-sm font-semibold", cat === c ? "bg-ink text-bg" : "hover:bg-surface")}>
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {shown.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </div>
  );
}
