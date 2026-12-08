import type { Metadata } from "next";
import { HeroPendulum } from "@/components/sections/hero-pendulum";
import { ServicesGrid } from "@/components/sections/services-grid";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Skills } from "@/components/sections/skills";
import { Process } from "@/components/sections/process";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/json-ld";
import { profile } from "@/data/profile";
import { services } from "@/data/services";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const sameAs = Object.values(site.socials).filter(Boolean);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Person", "@id": absoluteUrl("/#person"), name: site.name, jobTitle: profile.role, url: site.url, description: site.description, ...(sameAs.length ? { sameAs } : {}) },
          { "@type": "WebSite", "@id": absoluteUrl("/#website"), url: site.url, name: site.name, publisher: { "@id": absoluteUrl("/#person") } },
          ...services.map((s) => ({ "@type": "Service", name: s.title, description: s.summary, provider: { "@id": absoluteUrl("/#person") }, url: absoluteUrl(`/services#${s.slug}`) })),
        ],
      }} />
      <HeroPendulum />

      <section className="mx-auto max-w-6xl px-5 pt-24" aria-labelledby="intro-h">
        <h2 id="intro-h" className="display max-w-4xl text-4xl sm:text-6xl">{profile.headline}</h2>
        <div className="mt-8 space-y-4">
          {profile.intro.map((p) => <p key={p} className="prose-body text-lg">{p}</p>)}
        </div>
      </section>

      <ServicesGrid />
      <FeaturedProjects />
      <Skills />
      <Process />
      <CtaBand />
    </>
  );
}
