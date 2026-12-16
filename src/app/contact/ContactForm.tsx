"use client";

import { useActionState } from "react";
import { sendContactMessage, type ContactField, type ContactState } from "./actions";
import styles from "./contact.module.css";

const initialState: ContactState = { status: "idle" };

const FIELDS: { name: ContactField; label: string; type: "text" | "email" | "textarea"; autoComplete: string }[] = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", autoComplete: "email" },
  { name: "message", label: "What's on your mind?", type: "textarea", autoComplete: "off" },
];

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);

  if (state.status === "sent") {
    return (
      <div className={styles.sent} role="status">
        <h2 className={styles.sentTitle}>Thanks, it&apos;s on its way.</h2>
        <p>[A line on when you usually reply.]</p>
      </div>
    );
  }

  return (
    <form action={formAction} className={styles.form} noValidate>
      {FIELDS.map((field) => {
        const error = state.errors?.[field.name];
        const errorId = `${field.name}-error`;
        const common = {
          id: field.name,
          name: field.name,
          autoComplete: field.autoComplete,
          required: true,
          defaultValue: state.values?.[field.name] ?? "",
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
          className: styles.input,
        };
        return (
          <div key={field.name} className={styles.field}>
            <label htmlFor={field.name} className={styles.label}>
              {field.label}
            </label>
            {field.type === "textarea" ? (
              <textarea {...common} rows={6} maxLength={5000} />
            ) : (
              <input {...common} type={field.type} maxLength={field.type === "email" ? 254 : 100} />
            )}
            {error && (
              <p id={errorId} className={styles.error}>
                {error}
              </p>
            )}
          </div>
        );
      })}

      {/* Honeypot: hidden from people and screen readers, often filled in by bots. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {state.status === "error" && (
        <p className={styles.formError} role="alert">
          {state.message}
        </p>
      )}

      <button type="submit" className={`button button-primary ${styles.submit}`} disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
