import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

export function CtaBand({ title = "Have a process that wastes time?" }: { title?: string }) {
  const wa = whatsappLink("Hi Krishnendu, I'd like to talk about a project.");
  return (
    <section className="mx-auto mt-28 max-w-6xl px-5" aria-labelledby="cta-h">
      <div className="rounded-3xl bg-accent px-8 py-14 text-accent-ink sm:px-14">
        <h2 id="cta-h" className="display max-w-2xl text-4xl sm:text-6xl">{title}</h2>
        <p className="mt-4 max-w-xl text-lg">Tell me what you are trying to fix. I reply with questions or a scoped plan.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className={buttonVariants({ variant: "light", size: "lg" })}>Hire Me</Link>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", size: "lg" }) + " border-current text-accent-ink hover:bg-white/10"}>Message on WhatsApp</a>}
        </div>
      </div>
    </section>
  );
}
