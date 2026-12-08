import Link from "next/link";
import { services } from "@/data/services";
import { whatsappForService } from "@/lib/site";

export function ServicesGrid() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-24" aria-labelledby="services-h">
      <h2 id="services-h" className="display text-4xl sm:text-6xl">What I can take off your plate</h2>
      <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => {
          const wa = whatsappForService(s.title);
          return (
            <article key={s.slug} className="flex flex-col bg-bg p-7">
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="prose-body mt-2 flex-1">{s.summary}</p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <Link href={`/services#${s.slug}`} className="underline underline-offset-4">Details</Link>
                <Link href={`/contact?service=${encodeURIComponent(s.title)}`} className="underline underline-offset-4">Inquire</Link>
                {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp</a>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
