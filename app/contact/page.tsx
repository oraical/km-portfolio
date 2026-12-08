import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send a project inquiry to Krishnendu Mondal by form, email or WhatsApp.",
  alternates: { canonical: "/contact" },
};

type Props = { searchParams: Promise<{ service?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const sp = await searchParams;
  const service = Array.isArray(sp.service) ? sp.service[0] : sp.service;
  const wa = whatsappLink(service ? `Hi Krishnendu, I'd like to discuss ${service}.` : "Hi Krishnendu, I have a project in mind.");

  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-5 pt-20 lg:grid-cols-[1fr_20rem]">
      <div>
        <h1 className="display text-5xl sm:text-7xl">Tell me about your project</h1>
        <p className="prose-body mb-10 mt-5 text-lg">The more you say about the problem, the more useful my first reply will be.</p>
        <ContactForm defaultService={service} />
      </div>
      <aside aria-label="Other ways to reach me" className="space-y-4 lg:pt-44">
        <h2 className="font-bold">Prefer to write directly?</h2>
        {site.email && (
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 rounded-2xl border border-line p-4 font-semibold hover:bg-surface">
            <Mail className="size-5" aria-hidden /> {site.email}
          </a>
        )}
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-line p-4 font-semibold hover:bg-surface">
            <MessageCircle className="size-5" aria-hidden /> WhatsApp
          </a>
        )}
        {!site.email && !wa && <p className="text-sm text-muted">Use the form and I will reply by email.</p>}
      </aside>
    </div>
  );
}
