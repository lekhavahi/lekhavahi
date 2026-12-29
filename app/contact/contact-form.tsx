"use client";

import { useActionState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { sendMessage } from "./send-message";
import styles from "./contact.module.css";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, {});

  if (state.sent) {
    return (
      <div className={styles.confirmation} role="status">
        <CheckCircle2 size={32} aria-hidden="true" />
        <h2>Message sent</h2>
        <p>Thank you for contacting LekhaVahi. Our sales team will call you on the number you provided.</p>
      </div>
    );
  }

  return (
    <form action={action} className={styles.form}>
      <label>
        Your name
        <input name="name" autoComplete="name" maxLength={100} required defaultValue={state.values?.name} />
      </label>
      <label>
        Business name
        <input name="businessName" autoComplete="organization" maxLength={150} required defaultValue={state.values?.businessName} />
      </label>
      <label>
        Business address
        <textarea name="address" autoComplete="street-address" rows={3} maxLength={500} required defaultValue={state.values?.address} />
      </label>
      <label>
        Phone number
        <input name="phone" type="tel" autoComplete="tel" maxLength={30} required defaultValue={state.values?.phone} />
      </label>
      <label>
        Message (optional)
        <textarea name="message" rows={4} maxLength={3000} defaultValue={state.values?.message} />
      </label>
      <input name="website" hidden autoComplete="off" />
      {state.error && <p role="alert">{state.error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
        <Send size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
