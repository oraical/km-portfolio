import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";
import { JsonLd } from "@/components/json-ld";
import { CtaBand } from "@/components/sections/cta-band";
import { buttonVariants } from "@/components/ui/button";
import { absoluteUrl } from "@/lib/site";
import { whatsappForService } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Web development, data analytics, accounting, business automation, design and digital marketing services.",
  alternates: { canonical: "/services" },
};

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-bold">{title}</h4>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-20">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": services.map((s) => ({ "@type": "Service", name: s.title, description: s.summary, url: absoluteUrl(`/services#${s.slug}`), provider: { "@type": "Person", name: "Krishnendu Mondal" } })) }} />
      <h1 className="display text-5xl sm:text-7xl">Services</h1>
      <p className="prose-body mt-6 text-lg">Six areas, one point of contact. Each one starts with the problem you have.</p>

      <div className="mt-16 space-y-20">
        {services.map((s) => {
          const wa = whatsappForService(s.title);
          return (
            <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-h`} className="scroll-mt-24 border-t-2 border-ink pt-8">
              <h2 id={`${s.slug}-h`} className="display text-3xl sm:text-5xl">{s.title}</h2>
              <div className="mt-8 grid gap-10 md:grid-cols-2">
                <div className="space-y-6">
                  <div><h3 className="font-bold">The problem</h3><p className="prose-body mt-2">{s.problem}</p></div>
                  <div><h3 className="font-bold">My solution</h3><p className="prose-body mt-2">{s.solution}</p></div>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <List title="Deliverables" items={s.deliverables} />
                  <List title="Benefits" items={s.benefits} />
                  <div className="sm:col-span-2">
                    <h4 className="font-bold">Technologies</h4>
                    <ul className="mt-2 flex flex-wrap gap-2">{s.technologies.map((t) => <li key={t} className="rounded-full bg-surface px-3 py-1 text-sm">{t}</li>)}</ul>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/contact?service=${encodeURIComponent(s.title)}`} className={buttonVariants({ variant: "primary" })}>Inquire about {s.title}</Link>
                {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline" })}>WhatsApp</a>}
              </div>
            </section>
          );
        })}
      </div>
      <div className="-mx-5"><CtaBand title="Not sure which service you need?" /></div>
    </div>
  );
}
