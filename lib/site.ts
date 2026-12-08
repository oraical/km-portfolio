export const site = {
  name: "Krishnendu Mondal",
  title: "Krishnendu Mondal | Digital Solutions Specialist",
  description:
    "I help businesses simplify operations, manage data, automate workflows and build effective digital solutions.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  socials: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "",
  },
} as const;

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

/** Returns null when no WhatsApp number is configured, so callers can hide the link. */
export function whatsappLink(message?: string): string | null {
  if (!site.whatsapp) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}

export const whatsappForService = (serviceTitle: string) =>
  whatsappLink(`Hi Krishnendu, I'd like to discuss ${serviceTitle}.`);
