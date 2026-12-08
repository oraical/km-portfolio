import { describe, expect, it } from "vitest";
import { contactSchema, escapeHtml } from "@/lib/validation";

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  service: "Data Analytics",
  budget: "",
  timeline: "",
  message: "I need a Power BI dashboard for monthly sales.",
  consent: true,
  website: "",
  startedAt: Date.now() - 10_000,
};

describe("contactSchema", () => {
  it("accepts a valid inquiry", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects bad email, short message and missing consent", () => {
    const r = contactSchema.safeParse({ ...valid, email: "nope", message: "short", consent: false });
    expect(r.success).toBe(false);
    if (!r.success) expect(Object.keys(r.error.flatten().fieldErrors)).toEqual(expect.arrayContaining(["email", "message", "consent"]));
  });
  it("rejects a filled honeypot", () => {
    expect(contactSchema.safeParse({ ...valid, website: "http://spam" }).success).toBe(false);
  });
  it("rejects unknown services", () => {
    expect(contactSchema.safeParse({ ...valid, service: "Hacking" }).success).toBe(false);
  });
});

describe("escapeHtml", () => {
  it("escapes markup", () => {
    expect(escapeHtml(`<script>alert("x")</script>`)).toBe("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
  });
});
