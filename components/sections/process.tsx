import { workProcess } from "@/data/process";

export function Process() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-28" aria-labelledby="process-h">
      <h2 id="process-h" className="display text-4xl sm:text-6xl">How a project runs</h2>
      <ol className="mt-12 grid gap-8 md:grid-cols-4">
        {workProcess.map((s, i) => (
          <li key={s.title} className="border-t-2 border-ink pt-4">
            <p className="text-sm font-bold text-muted">Step {i + 1}</p>
            <h3 className="mt-1 text-xl font-bold">{s.title}</h3>
            <p className="prose-body mt-2">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
