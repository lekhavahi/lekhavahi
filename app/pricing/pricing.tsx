"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { useTranslation } from "../i18n/language";
import { plans } from "./plans";
import styles from "./pricing.module.css";

export function Pricing() {
  const t = useTranslation();

  return (
    <div className={styles.pricing}>
      <h1>{t("pricingTitle")}</h1>
      <p className={styles.intro}>{t("pricingIntro")}</p>
      <div className={styles.plans}>
        {plans.map(({ id, name, price, features }) => (
          <section key={id} className={styles.plan} aria-labelledby={id}>
            <h2 id={id}>{name}</h2>
            <p className={styles.price}>
              <strong>₹{price}</strong> {t("perMonth")}
            </p>
            <p className={styles.included}>
              {id === "free"
                ? t("included")
                : id === "advance"
                  ? t("plusFree")
                  : t("plusAdvance")}
            </p>
            <ul>
              {features.map((feature) => (
                <li key={feature}>
                  <Check size={18} aria-hidden="true" />
                  {t(feature)}
                </li>
              ))}
            </ul>
            <Link className={styles.action} href={`/contact?plan=${id}`}>
              {t("askAbout").replace("{plan}", name)}
            </Link>
          </section>
        ))}
      </div>
      <section className={styles.custom} aria-labelledby="custom-title">
        <div>
          <h2 id="custom-title">{t("customTitle")}</h2>
          <p>{t("customText")}</p>
        </div>
        <Link className={styles.action} href="/contact?plan=custom">
          {t("customAction")}
        </Link>
      </section>
    </div>
  );
}
