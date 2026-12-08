import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { Skills } from "@/components/sections/skills";
import { CtaBand } from "@/components/sections/cta-band";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description: "Background, skills and experience of Krishnendu Mondal, a multi-disciplinary digital solutions specialist.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const hasResume = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pt-20">
        <h1 className="display text-5xl sm:text-7xl">About</h1>
        <p className="mt-6 text-xl font-semibold">{profile.role}</p>
        <div className="mt-6 space-y-4">{profile.intro.map((p) => <p key={p} className="prose-body text-lg">{p}</p>)}</div>
        {hasResume && (
          <a href="/resume.pdf" download className={buttonVariants({ variant: "primary", size: "lg" }) + " mt-8"}>
            <Download className="size-5" aria-hidden /> Download resume
          </a>
        )}

        {profile.journey.length > 0 && (
          <section className="mt-20" aria-labelledby="journey-h">
            <h2 id="journey-h" className="display text-3xl sm:text-5xl">Career journey</h2>
            <ol className="mt-8 space-y-6">
              {profile.journey.map((j) => (
                <li key={j.year + j.title} className="grid gap-1 border-t border-line pt-4 sm:grid-cols-[8rem_1fr]">
                  <span className="font-bold">{j.year}</span>
                  <div><p className="font-bold">{j.title}</p><p className="prose-body">{j.description}</p></div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {profile.experience.length > 0 && (
          <section className="mt-20" aria-labelledby="exp-h">
            <h2 id="exp-h" className="display text-3xl sm:text-5xl">Work experience</h2>
            <ul className="mt-8 space-y-6">
              {profile.experience.map((e) => (
                <li key={e.role + e.company} className="border-t border-line pt-4">
                  <p className="font-bold">{e.role}, {e.company}</p>
                  <p className="text-sm text-muted">{e.period}</p>
                  <p className="prose-body mt-1">{e.summary}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {profile.education.length > 0 && (
          <section className="mt-20" aria-labelledby="edu-h">
            <h2 id="edu-h" className="display text-3xl sm:text-5xl">Education and qualifications</h2>
            <ul className="mt-8 space-y-4">
              {profile.education.map((e) => (
                <li key={e.title} className="border-t border-line pt-4">
                  <p className="font-bold">{e.title}</p>
                  <p className="text-muted">{e.institution}, {e.period}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <Skills />
      <CtaBand title="Want to work together?" />
    </>
  );
}
