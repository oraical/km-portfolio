"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Field, Input, Select, Textarea } from "./ui/field";
import { budgetOptions, contactSchema, serviceOptions, timelineOptions, type ContactInput } from "@/lib/validation";
import Link from "next/link";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      service: serviceOptions.find((s) => s === defaultService),
      budget: "",
      timeline: "",
      website: "",
    },
  });

  async function onSubmit(values: ContactInput, e?: React.BaseSyntheticEvent) {
    if (status === "sending") return; // prevents duplicate submissions
    setStatus("sending");
    setServerError("");
    const formEl = e?.currentTarget as HTMLFormElement | undefined;
    const startedAt = Number(formEl?.dataset.startedAt) || undefined;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, startedAt }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Record<string, string[]> };
      if (res.ok && json.ok) return setStatus("success");
      if (json.fields) {
        for (const [k, v] of Object.entries(json.fields)) setError(k as keyof ContactInput, { message: v[0] });
      }
      setServerError(json.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerError("Network problem. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-line bg-surface p-8">
        <CheckCircle2 className="size-8 text-accent" aria-hidden />
        <h2 className="display mt-4 text-3xl">Message sent</h2>
        <p className="prose-body mt-2">Thanks. I will reply to the email you gave.</p>
      </div>
    );
  }

  const err = (k: keyof ContactInput) => errors[k]?.message as string | undefined;
  const aria = (k: keyof ContactInput) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form
      ref={(node) => {
        if (node && !node.dataset.startedAt) {
          node.dataset.startedAt = String(Date.now());
        }
      }}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6"
      aria-busy={status === "sending"}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" error={err("name")}>
          <Input id="name" autoComplete="name" {...aria("name")} {...register("name")} />
        </Field>
        <Field label="Email" htmlFor="email" error={err("email")}>
          <Input id="email" type="email" autoComplete="email" {...aria("email")} {...register("email")} />
        </Field>
      </div>

      <Field label="Service" htmlFor="service" error={err("service")}>
        <Select id="service" defaultValue={defaultService && serviceOptions.some((s) => s === defaultService) ? defaultService : ""} {...aria("service")} {...register("service")}>
          <option value="" disabled>Choose a service</option>
          {serviceOptions.map((s) => <option key={s}>{s}</option>)}
        </Select>
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Budget" htmlFor="budget" optional>
          <Select id="budget" {...register("budget")}>
            <option value="">Prefer not to say</option>
            {budgetOptions.map((s) => <option key={s}>{s}</option>)}
          </Select>
        </Field>
        <Field label="Timeline" htmlFor="timeline" optional>
          <Select id="timeline" {...register("timeline")}>
            <option value="">Not decided</option>
            {timelineOptions.map((s) => <option key={s}>{s}</option>)}
          </Select>
        </Field>
      </div>

      <Field label="Project description" htmlFor="message" error={err("message")}>
        <Textarea id="message" {...aria("message")} {...register("message")} />
      </Field>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" className="mt-1 size-5 accent-[var(--accent)]" {...aria("consent")} {...register("consent")} />
          <span>
            I agree that my details are used to reply to this inquiry, as described in the{" "}
            <Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link>.
          </span>
        </label>
        {err("consent") && <p id="consent-error" role="alert" className="mt-2 text-sm text-red-700 dark:text-red-400">{err("consent")}</p>}
      </div>

      {status === "error" && <p role="alert" className="rounded-xl border border-red-600 p-4 text-sm">{serverError}</p>}

      <Button type="submit" variant="accent" size="lg" disabled={status === "sending"}>
        {status === "sending" ? <><Loader2 className="size-5 animate-spin" aria-hidden /> Sending</> : "Send inquiry"}
      </Button>
    </form>
  );
}
