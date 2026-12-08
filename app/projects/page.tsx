import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectGrid } from "@/components/project-grid";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected projects: document management, invoice automation, AI pose detection and web applications.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-20">
      <h1 className="display text-5xl sm:text-7xl">Projects</h1>
      <p className="prose-body mb-12 mt-6 text-lg">Real tools and interfaces I have built, from document automation to AI in the browser.</p>
      <ProjectGrid projects={projects} />
    </div>
  );
}
