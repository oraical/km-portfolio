import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="display text-6xl sm:text-8xl">Page not found</h1>
      <p className="prose-body mx-auto mt-6">That address does not exist. It may have moved.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className={buttonVariants({ size: "lg" })}>Go to home</Link>
        <Link href="/projects" className={buttonVariants({ variant: "outline", size: "lg" })}>See projects</Link>
      </div>
    </div>
  );
}
