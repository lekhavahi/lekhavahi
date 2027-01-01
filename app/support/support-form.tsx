"use client";

import { useActionState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { useLanguage, useTranslation } from "../i18n/language";
import styles from "../contact/contact.module.css";
import { raiseTicket } from "./raise-ticket";
import { gstinPattern } from "./registration";

export function SupportForm() {
  const language = useLanguage();
  const t = useTranslation();
  const [state, action, pending] = useActionState(raiseTicket, {});

  return (
    <section className={styles.contact}>
      <div className={styles.intro}>
        <h1>{t("support")}</h1>
        <p>{t("ticketIntro")}</p>
        <p>{t("registrationHint")}</p>
      </div>
      {state.sent ? (
        <div className={styles.confirmation} role="status">
          <CheckCircle2 size={32} aria-hidden="true" />
          <h2>{t("ticketCreated")}</h2>
          <p>
            {t("ticketNumber")} <strong>{state.ticket}</strong>
          </p>
          <p>{t("ticketConfirmation")}</p>
        </div>
      ) : (
        <form action={action} className={styles.form}>
          <input type="hidden" name="language" value={language} />
          <input name="website" hidden autoComplete="off" />
          <label>
            {t("name")}
            <input
              name="name"
              autoComplete="name"
              maxLength={100}
              required
              defaultValue={state.values?.name}
            />
          </label>
          <label>
            {t("ticketEmail")}
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
              defaultValue={state.values?.email}
            />
          </label>
          <label>
            {t("registeredMobile")}
            <input
              name="mobile"
              type="tel"
              autoComplete="tel"
              maxLength={20}
              defaultValue={state.values?.mobile}
            />
          </label>
          <label>
            {t("registeredBusiness")}
            <input
              name="businessName"
              autoComplete="organization"
              maxLength={100}
              required
              defaultValue={state.values?.businessName}
            />
          </label>
          <label>
            GSTIN
            <input
              name="gstin"
              autoCapitalize="characters"
              spellCheck={false}
              pattern={gstinPattern}
              title={t("gstinError")}
              maxLength={15}
              required
              defaultValue={state.values?.gstin}
            />
          </label>
          <label>
            {t("registeredAddress")}
            <textarea
              name="address"
              autoComplete="street-address"
              rows={3}
              maxLength={500}
              required
              defaultValue={state.values?.address}
            />
          </label>
          <label>
            {t("ticketSubject")}
            <input
              name="subject"
              maxLength={120}
              required
              defaultValue={state.values?.subject}
            />
          </label>
          <label>
            {t("ticketDetails")}
            <textarea
              name="details"
              rows={6}
              maxLength={3000}
              required
              defaultValue={state.values?.details}
            />
          </label>
          {state.error && <p role="alert">{t(state.error)}</p>}
          <button type="submit" disabled={pending}>
            {pending ? t("sending") : t("raiseTicket")}
            <Send size={17} aria-hidden="true" />
          </button>
        </form>
      )}
    </section>
  );
}
