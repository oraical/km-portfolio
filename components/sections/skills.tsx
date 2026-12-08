import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-28" aria-labelledby="skills-h">
      <h2 id="skills-h" className="display text-4xl sm:text-6xl">Skills and tools</h2>
      <dl className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {skillGroups.map((g) => (
          <div key={g.title} className="border-t border-line pt-4">
            <dt className="font-bold">{g.title}</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {g.items.map((i) => <span key={i} className="rounded-full bg-surface px-3 py-1 text-sm">{i}</span>)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
