import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service", description: "Terms for using this website and inquiring about services.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-20">
      <h1 className="display text-5xl">Terms of Service</h1>
      <div className="prose-body mt-8 space-y-5">
        <p>This website describes the services of Krishnendu Mondal. Sending an inquiry does not create a contract.</p>
        <h2 className="text-xl font-bold text-ink">Engagements</h2>
        <p>Work is agreed in writing before it starts, including scope, deliverables, timeline and price. Terms in that agreement replace these general terms.</p>
        <h2 className="text-xl font-bold text-ink">Content</h2>
        <p>Text, designs and code on this site belong to their author unless stated otherwise. Please do not copy them without permission.</p>
        <h2 className="text-xl font-bold text-ink">Liability</h2>
        <p>Information here is provided in good faith and may change. Links to other sites are not endorsements.</p>
        <p>This is a plain-language template. Owner: have it reviewed before launch.</p>
      </div>
    </article>
  );
}
