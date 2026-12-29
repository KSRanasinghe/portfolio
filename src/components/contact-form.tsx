"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { contact } from "@/data/portfolio";
import { sendEmail, type ContactMessage } from "@/lib/email-service";

type Errors = Partial<Record<keyof ContactMessage, string>>;

const fieldClass =
  "w-full rounded-xl border bg-background px-4 py-3 text-base transition-colors outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive";

function validate(data: ContactMessage) {
  const errors: Errors = {};
  if (!data.name) errors.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(data.email))
    errors.email = "Please enter a valid email address.";
  if (!data.message) errors.message = "Please write a message.";
  return errors;
}

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const get = (name: string) => String(values.get(name) ?? "").trim();
    const data = {
      name: get("name"),
      email: get("email"),
      message: get("message"),
    };

    const found = validate(data);
    setErrors(found);
    setStatus("idle");

    const firstWrong = Object.keys(found)[0];
    if (firstWrong) {
      form.querySelector<HTMLElement>(`[name="${firstWrong}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await sendEmail(data);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  // Props shared by all three fields
  const field = (name: keyof ContactMessage) => ({
    id: name,
    name,
    className: fieldClass,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const label = (name: keyof ContactMessage, text: string) => (
    <label htmlFor={name} className="mb-1.5 block text-sm font-semibold">
      {text}
    </label>
  );

  const error = (name: keyof ContactMessage) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 text-sm text-accent-foreground">
        {errors[name]}
      </p>
    );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-4 rounded-2xl border bg-card p-5 shadow-soft md:p-6"
    >
      <div>
        {label("name", "Name")}
        <input type="text" autoComplete="name" {...field("name")} />
        {error("name")}
      </div>
      <div>
        {label("email", "Email")}
        <input type="email" autoComplete="email" {...field("email")} />
        {error("email")}
      </div>
      <div>
        {label("message", "Message")}
        <textarea rows={4} {...field("message")} />
        {error("message")}
      </div>

      <Button
        type="submit"
        disabled={status === "sending"}
        className="h-11 rounded-full px-6 font-semibold"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>

      <p role="status" className="text-sm font-medium empty:hidden">
        {status === "sent" && "Thank you! Your message has been sent."}
        {status === "failed" && (
          <>
            Sorry, your message could not be sent. Please email me at{" "}
            <a
              href={`mailto:${contact.email}`}
              className="text-accent-foreground underline underline-offset-4"
            >
              {contact.email}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
