import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { services } from "@/data/services";

export function SiteFooter() {
  const wa = whatsappLink("Hi Krishnendu, I found your website and have a project in mind.");
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="display text-3xl">Krishnendu Mondal</p>
          <p className="prose-body mt-3">{site.description}</p>
        </div>
        <div>
          <p className="font-bold">Services</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {services.map((s) => (
              <li key={s.slug}><Link className="hover:text-ink" href={`/services#${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link className="hover:text-ink" href="/contact">Project inquiry form</Link></li>
            {site.email && <li><a className="hover:text-ink" href={`mailto:${site.email}`}>{site.email}</a></li>}
            {wa && <li><a className="hover:text-ink" href={wa} {...external}>WhatsApp</a></li>}
            {site.socials.linkedin && <li><a className="hover:text-ink" href={site.socials.linkedin} {...external}>LinkedIn</a></li>}
            {site.socials.github && <li><a className="hover:text-ink" href={site.socials.github} {...external}>GitHub</a></li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-5 text-sm text-muted">
          <p>© {new Date().getFullYear()} Krishnendu Mondal</p>
          <p className="flex gap-5">
            <Link href="/privacy" className="hover:text-ink">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-ink">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
