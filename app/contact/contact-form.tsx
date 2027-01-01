"use client";

import { useTranslation } from "@/app/i18n/language";
import { Suspense, useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { planName } from "../pricing/plans";
import { CheckCircle2, Send } from "lucide-react";
import { sendMessage } from "./send-message";
import styles from "./contact.module.css";

export function ContactForm() {
  return (
    <Suspense fallback={<Form />}>
      <PlanForm />
    </Suspense>
  );
}

function PlanForm() {
  const id = useSearchParams().get("plan");
  return <Form key={id} plan={id} />;
}

function Form({ plan = null }: { plan?: string | null }) {
  const name = planName(plan);
  const t = useTranslation();
  const [state, action, pending] = useActionState(sendMessage, {});

  if (state.sent) {
    return (
      <div className={styles.confirmation} role="status">
        <CheckCircle2 size={32} aria-hidden="true" />
        <h2>{t("sent")}</h2>
        <p>{t("thanks")}</p>
      </div>
    );
  }

  return (
    <form action={action} className={styles.form}>
      {name && (
        <p className={styles.plan}>
          {t("selectedPlan")} · {plan === "custom" ? t("customPlan") : name}
          <input type="hidden" name="plan" value={plan ?? ""} />
        </p>
      )}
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
        {t("business")}
        <input
          name="businessName"
          autoComplete="organization"
          maxLength={150}
          required
          defaultValue={state.values?.businessName}
        />
      </label>
      <label>
        {t("address")}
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
        {t("phone")}
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={30}
          required
          defaultValue={state.values?.phone}
        />
      </label>
      <label>
        {t("message")}
        <textarea
          name="message"
          rows={4}
          maxLength={3000}
          defaultValue={state.values?.message}
        />
      </label>
      <input name="website" hidden autoComplete="off" />
      {state.error && <p role="alert">{t(state.error)}</p>}
      <button type="submit" disabled={pending}>
        {pending ? t("sending") : t("send")}
        <Send size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
