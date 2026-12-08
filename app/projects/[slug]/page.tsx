import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { ProjectVisual } from "@/components/project-visual";
import { CtaBand } from "@/components/sections/cta-band";
import { buttonVariants } from "@/components/ui/button";
import Image from "next/image";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return { title: p.title, description: p.tagline, alternates: { canonical: `/projects/${p.slug}` }, openGraph: { title: p.title, description: p.tagline } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <>
      <article className="mx-auto max-w-6xl px-5 pt-16">
        <Link href="/projects" className="text-sm font-semibold underline underline-offset-4">All projects</Link>
        <p className="mt-8 font-semibold text-muted">{p.category}</p>
        <h1 className="display mt-2 text-5xl sm:text-7xl">{p.title}</h1>
        <p className="prose-body mt-5 text-xl">{p.tagline}</p>
        {(p.demoUrl || p.sourceUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {p.demoUrl && <a href={p.demoUrl} {...ext} className={buttonVariants({ variant: "primary" })}>Live demo <ExternalLink className="size-4" aria-hidden /></a>}
            {p.sourceUrl && <a href={p.sourceUrl} {...ext} className={buttonVariants({ variant: "outline" })}>Source code <ExternalLink className="size-4" aria-hidden /></a>}
          </div>
        )}

        <div className="mt-12"><ProjectVisual project={p} priority /></div>
        {p.screenshots.length > 1 && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {p.screenshots.slice(1).map((s) => (
              <div key={s.src} className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line">
                <Image src={s.src} alt={s.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" loading="lazy" />
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <section aria-labelledby="problem-h"><h2 id="problem-h" className="display text-3xl">Problem</h2><p className="prose-body mt-3">{p.problem}</p></section>
          <section aria-labelledby="solution-h"><h2 id="solution-h" className="display text-3xl">Solution</h2><p className="prose-body mt-3">{p.solution}</p></section>
          <section aria-labelledby="features-h">
            <h2 id="features-h" className="display text-3xl">Features</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </section>
          <section aria-labelledby="stack-h">
            <h2 id="stack-h" className="display text-3xl">Technology</h2>
            <ul className="mt-3 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className="rounded-full bg-surface px-3 py-1 text-sm">{s}</li>)}</ul>
          </section>
        </div>
      </article>
      <CtaBand title="Want something like this for your business?" />
    </>
  );
}
