"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { AlertCircle, Check, Send, Spinner } from "@/components/ui/icons";
import { contactFormMode, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldName = keyof ContactValues;
type FieldErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const EMPTY_VALUES: ContactValues = { name: "", email: "", subject: "", message: "" };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const FIELD_ORDER: FieldName[] = ["name", "email", "subject", "message"];

const fieldBaseClasses =
  "w-full rounded-xl border bg-paper px-4 text-sm text-ink transition-colors duration-200 placeholder:text-muted/60 focus:outline-none focus-visible:outline-none";

function validate(values: ContactValues): FieldErrors {
  const errors: FieldErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Please enter a valid email address, for example name@example.com.";
  }

  if (values.subject.trim().length < 2) {
    errors.subject = "Please add a subject.";
  }

  const message = values.message.trim();
  if (!message) {
    errors.message = "Please tell me a little about your project.";
  } else if (message.length < 20) {
    errors.message = `Please add a little more detail — ${20 - message.length} more characters or so.`;
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");

  const fieldRefs = useRef<
    Record<FieldName, HTMLInputElement | HTMLTextAreaElement | null>
  >({ name: null, email: null, subject: null, message: null });

  const successRef = useRef<HTMLDivElement>(null);
  /** Set while resetting so focus lands on the first field once it remounts. */
  const focusNameAfterReset = useRef(false);

  const isSubmitting = status === "submitting";
  const hasErrors = Object.keys(errors).length > 0;

  // The form and the success panel replace each other, so focus has to be
  // re-established deliberately after each swap instead of being dropped.
  useEffect(() => {
    if (status === "success") {
      successRef.current?.focus();
      return;
    }
    if (status === "idle" && focusNameAfterReset.current) {
      focusNameAfterReset.current = false;
      fieldRefs.current.name?.focus();
    }
  }, [status]);

  function updateField(field: FieldName, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    // Clear a field's error as soon as the visitor starts correcting it.
    setErrors((previous) => {
      if (!previous[field]) {
        return previous;
      }
      const next = { ...previous };
      delete next[field];
      return next;
    });
    if (status === "error") {
      setStatus("idle");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
      if (firstInvalid) {
        fieldRefs.current[firstInvalid]?.focus();
      }
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error ?? "Request failed");
      }

      setSubmittedName(values.name.trim());
      setValues(EMPTY_VALUES);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function resetForm() {
    setValues(EMPTY_VALUES);
    setErrors({});
    focusNameAfterReset.current = true;
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        role="status"
        aria-live="polite"
        tabIndex={-1}
        className="rounded-[1.25rem] border border-accent/25 bg-accent-soft/60 p-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-9"
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-5 font-display text-xl font-semibold text-ink sm:text-2xl">
          Thanks{submittedName ? `, ${submittedName}` : ""} — your message is
          ready.
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-muted">
          Your message has been submitted successfully. It is now stored with
          the portfolio inbox and will be available to the administrator.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button
            onClick={resetForm}
            variant="secondary"
            icon={<Send />}
            iconPosition="left"
          >
            Send another message
          </Button>
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="text-sm font-medium text-accent-strong transition-colors hover:text-ink"
          >
            {siteConfig.contact.email}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-busy={isSubmitting}
      className="rounded-[1.25rem] border border-line bg-paper p-6 sm:p-8"
    >
      <div className="space-y-6">
        <Field
          id="contact-name"
          label="Name"
          error={errors.name}
          hint="So I know who I am replying to."
        >
          <input
            ref={(node) => {
              fieldRefs.current.name = node;
            }}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            disabled={isSubmitting}
            onChange={(event) => updateField("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("contact-name", Boolean(errors.name))}
            placeholder="Your full name"
            className={cn(
              fieldBaseClasses,
              "h-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              errors.name
                ? "border-red-400 focus:border-red-500"
                : "border-line-strong focus:border-accent",
            )}
          />
        </Field>

        <Field
          id="contact-email"
          label="Email"
          error={errors.email}
          hint="Where I should send the reply."
        >
          <input
            ref={(node) => {
              fieldRefs.current.email = node;
            }}
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            disabled={isSubmitting}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("contact-email", Boolean(errors.email))}
            placeholder="name@example.com"
            className={cn(
              fieldBaseClasses,
              "h-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              errors.email
                ? "border-red-400 focus:border-red-500"
                : "border-line-strong focus:border-accent",
            )}
          />
        </Field>

        <Field
          id="contact-subject"
          label="Subject"
          error={errors.subject}
          hint="A short summary of what you need."
        >
          <input
            ref={(node) => {
              fieldRefs.current.subject = node;
            }}
            id="contact-subject"
            name="subject"
            type="text"
            value={values.subject}
            disabled={isSubmitting}
            onChange={(event) => updateField("subject", event.target.value)}
            aria-invalid={errors.subject ? true : undefined}
            aria-describedby={describedBy("contact-subject", Boolean(errors.subject))}
            placeholder="Project enquiry"
            className={cn(
              fieldBaseClasses,
              "h-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              errors.subject
                ? "border-red-400 focus:border-red-500"
                : "border-line-strong focus:border-accent",
            )}
          />
        </Field>

        <Field
          id="contact-message"
          label="Message"
          error={errors.message}
          hint="What are you building, and what would a good outcome look like?"
        >
          <textarea
            ref={(node) => {
              fieldRefs.current.message = node;
            }}
            id="contact-message"
            name="message"
            rows={6}
            value={values.message}
            disabled={isSubmitting}
            onChange={(event) => updateField("message", event.target.value)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy(
              "contact-message",
              Boolean(errors.message),
            )}
            placeholder="A few sentences about the project, timeline and anything already in place."
            className={cn(
              fieldBaseClasses,
              "min-h-[9rem] resize-y py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              errors.message
                ? "border-red-400 focus:border-red-500"
                : "border-line-strong focus:border-accent",
            )}
          />
        </Field>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          icon={isSubmitting ? <Spinner /> : <Send />}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? "Sending…" : "Send Message"}
        </Button>

        <p className="text-xs leading-relaxed text-muted sm:max-w-[16rem] sm:text-right">
          {contactFormMode === "demo"
            ? "Validation and states are live. Delivery is connected in the next build phase."
            : "Your message goes straight to my inbox."}
        </p>
      </div>

      {/* Announce the failure without moving focus away from the form. */}
      {status === "error" ? (
        <p
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          Something went wrong sending that. Please try again, or email me
          directly at {siteConfig.contact.email}.
        </p>
      ) : null}

      {hasErrors && status === "idle" ? (
        <p className="mt-5 text-sm text-red-600" aria-live="polite">
          Please fix the highlighted fields and try again.
        </p>
      ) : null}
    </form>
  );
}

function describedBy(id: string, hasError: boolean) {
  return hasError ? `${id}-error ${id}-hint` : `${id}-hint`;
}

interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
}

function Field({ id, label, hint, error, children }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-ink"
      >
        {label}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      <div className="mt-2.5">{children}</div>
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-2 flex items-start gap-1.5 text-xs text-red-600"
        >
          <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
