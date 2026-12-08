import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How contact form data is collected and used.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-20">
      <h1 className="display text-5xl">Privacy Policy</h1>
      <div className="prose-body mt-8 space-y-5">
        <p>This site does not use advertising trackers. It stores one setting in your browser: your light or dark theme choice.</p>
        <h2 className="text-xl font-bold text-ink">Contact form</h2>
        <p>When you send an inquiry, I receive your name, email, chosen service, optional budget and timeline, and your message. I use them only to reply to you and to discuss the project. Messages are delivered by email through Resend; the site does not keep a copy in a database.</p>
        <h2 className="text-xl font-bold text-ink">Spam protection</h2>
        <p>The server briefly keeps your IP address in memory to limit repeated submissions. It is not written to logs or stored permanently.</p>
        <h2 className="text-xl font-bold text-ink">Your rights</h2>
        <p>You can ask me to delete correspondence I hold about you{site.email ? <> by emailing <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></> : " by using the contact form"}.</p>
        <p>This policy is a plain-language template. Owner: review it against the laws that apply to you before launch.</p>
      </div>
    </article>
  );
}
