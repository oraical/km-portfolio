import { z } from "zod";

export const serviceOptions = [
  "Web Development",
  "Data Analytics",
  "Accounting Solutions",
  "Business Automation",
  "Graphic & UI/UX Design",
  "Digital Marketing",
  "Something else",
] as const;

export const budgetOptions = ["Under $500", "$500 – $2,000", "$2,000 – $5,000", "$5,000+", "Not sure yet"] as const;
export const timelineOptions = ["As soon as possible", "Within a month", "1–3 months", "Flexible"] as const;

const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

export const contactSchema = z.object({
  name: z.string().transform(clean).pipe(z.string().min(2, "Enter your name").max(100)),
  email: z.string().transform(clean).pipe(z.string().email("Enter a valid email address").max(200)),
  service: z.enum(serviceOptions, { error: "Choose a service" }),
  budget: z.enum(budgetOptions).optional().or(z.literal("")),
  timeline: z.enum(timelineOptions).optional().or(z.literal("")),
  message: z
    .string()
    .transform(clean)
    .pipe(z.string().min(20, "Describe your project in at least 20 characters").max(4000)),
  consent: z.literal(true, { error: "Please agree to the privacy policy" }),
  /** Honeypot: real people never fill this in. */
  website: z.string().max(0).optional().or(z.literal("")),
  /** Epoch ms when the form was rendered; used to reject instant bot submissions. */
  startedAt: z.number().int(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
