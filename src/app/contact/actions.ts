"use server";

import { deliverMessage } from "@/lib/mail";

export type ContactField = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "sent" | "invalid" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  /** Echoed back so the visitor doesn't lose what they typed. */
  values?: Partial<Record<ContactField, string>>;
};

const LIMITS = { name: 100, email: 254, message: 5000 } as const;
// Deliberately simple: one @, something on each side, a dot in the domain, no spaces.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Server-side checks only: nothing from the browser is trusted.
 * Rate limiting is not done here (an in-memory counter does nothing on serverless);
 * see CLAUDE.md, "Contact form".
 */
export async function sendContactMessage(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: people never see this field, bots tend to fill it. Pretend it worked.
  if (field(formData, "website") !== "") {
    return { status: "sent" };
  }

  const values = {
    name: field(formData, "name"),
    email: field(formData, "email"),
    message: field(formData, "message"),
  };

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Please tell me your name.";
  else if (values.name.length > LIMITS.name) errors.name = `Keep it under ${LIMITS.name} characters.`;

  if (!values.email) errors.email = "I need an email address to reply to.";
  else if (values.email.length > LIMITS.email || !EMAIL_PATTERN.test(values.email))
    errors.email = "That email address doesn't look right.";

  if (!values.message) errors.message = "The message is empty.";
  else if (values.message.length > LIMITS.message)
    errors.message = `Keep it under ${LIMITS.message} characters, or email me directly.`;

  if (Object.keys(errors).length > 0) {
    return { status: "invalid", errors, values };
  }

  const result = await deliverMessage(values);
  if (!result.ok) {
    return {
      status: "error",
      message: "Sorry, the message didn't go through. Please email me directly instead.",
      values,
    };
  }

  return { status: "sent" };
}
