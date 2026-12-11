"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/Button";
import { FormField, inputStyles } from "@/components/ui/FormField";
import { cn } from "@/lib/utils";
import { submitContactAction } from "@/server/actions/contact";
import { contactMessageSchema } from "@/validation/contact";

// What the visitor types (before cleaning) and what the schema produces (after).
type FormInput = z.input<typeof contactMessageSchema>;
type FormOutput = z.output<typeof contactMessageSchema>;

const fieldNames = ["name", "email", "subject", "message", "hpField"] as const;
type FieldName = (typeof fieldNames)[number];

function isFieldName(value: string): value is FieldName {
  return (fieldNames as readonly string[]).includes(value);
}

type Status = { type: "success" | "error"; message: string };

export function ContactForm() {
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, unknown, FormOutput>({
    // The SAME schema the server uses, now giving instant feedback.
    resolver: zodResolver(contactMessageSchema),
    defaultValues: { name: "", email: "", subject: "", message: "", hpField: "" },
  });

  const [status, setStatus] = useState<Status | null>(null);

  // Everything one input needs: id, styling, accessibility, and form wiring.
  function fieldProps(name: "name" | "email" | "subject" | "message") {
    const hasError = Boolean(errors[name]);
    return {
      id: name,
      className: inputStyles,
      "aria-invalid": hasError ? true : undefined,
      "aria-describedby": hasError ? `${name}-error` : undefined,
      ...register(name),
    };
  }

  // Runs only when the browser-side validation passed.
  async function onSubmit(values: FormOutput) {
    setStatus(null);

    try {
      const result = await submitContactAction(values);

      if (result.success) {
        setStatus({ type: "success", message: result.message });
        reset();
        return;
      }

      // The server disagreed with something: show its errors on the fields.
      for (const [field, messages] of Object.entries(result.fieldErrors ?? {})) {
        const firstMessage = messages?.[0];
        if (firstMessage && isFieldName(field)) {
          setError(field, { message: firstMessage });
        }
      }
      setStatus({ type: "error", message: result.message });
    } catch {
      setStatus({
        type: "error",
        message:
          "Could not send your message. Please check your connection and try again.",
      });
    }
  }

  return (
    // noValidate: we show our own, accessible error messages instead of the
    // browser's default pop-ups.
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField id="name" label="Name" error={errors.name?.message}>
          <input type="text" autoComplete="name" {...fieldProps("name")} />
        </FormField>

        <FormField id="email" label="Email" error={errors.email?.message}>
          <input type="email" autoComplete="email" {...fieldProps("email")} />
        </FormField>
      </div>

      <FormField id="subject" label="Subject" error={errors.subject?.message}>
        <input type="text" {...fieldProps("subject")} />
      </FormField>

      <FormField
        id="message"
        label="Message"
        hint="At least 10 characters."
        error={errors.message?.message}
      >
        <textarea
          rows={7}
          {...fieldProps("message")}
          className={cn(inputStyles, "resize-y")}
        />
      </FormField>

      {/* HONEYPOT: invisible and unreachable for real visitors. Bots that
          fill every field fill this one, and the server then discards the
          message without telling them.
          The name "hpField" means nothing to browsers, so autofill leaves
          it alone. The data-* attributes tell password managers to skip it. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="hpField">Leave this field empty</label>
        <input
          id="hpField"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          data-lpignore="true"
          data-1p-ignore="true"
          data-form-type="other"
          {...register("hpField")}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send message"}
        </Button>

        {/* A live region: screen readers announce changes inside it */}
        <div aria-live="polite">
          {status && (
            <p
              className={cn(
                "text-sm",
                status.type === "success"
                  ? "text-foreground"
                  : "text-red-700 dark:text-red-400",
              )}
            >
              {status.message}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}