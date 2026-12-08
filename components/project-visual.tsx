import Image from "next/image";
import type { Project } from "@/data/projects";

/** Uses the first real screenshot when available; otherwise draws a neutral browser frame in the project colour. */
export function ProjectVisual({ project, priority = false }: { project: Project; priority?: boolean }) {
  const shot = project.screenshots[0];
  if (shot) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
        <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" priority={priority} />
      </div>
    );
  }
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line" style={{ background: project.color }} role="img" aria-label={`${project.title} project preview`}>
      <div className="absolute inset-x-[8%] top-[14%] bottom-0 rounded-t-xl bg-white/90 shadow-xl">
        <div className="flex gap-1.5 border-b border-black/10 px-3 py-2">
          {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-black/20" />)}
        </div>
        <div className="space-y-3 p-4">
          <div className="h-4 w-2/3 rounded bg-black/80" />
          <div className="h-2.5 w-full rounded bg-black/15" />
          <div className="h-2.5 w-5/6 rounded bg-black/15" />
          <div className="grid grid-cols-3 gap-2 pt-2">
            {[0, 1, 2].map((i) => <div key={i} className="h-14 rounded-lg" style={{ background: project.color, opacity: 0.35 + i * 0.2 }} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
