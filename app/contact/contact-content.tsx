"use client";

import { useTranslation } from "@/app/i18n/language";
import { Mail } from "lucide-react";
import { ContactForm } from "./contact-form";
import styles from "./contact.module.css";

export default function ContactPage() {
  const t = useTranslation();
  return (
    <section className={styles.contact}>
      <div className={styles.intro}>
        <h1>{t("contact")}</h1>
        <p>{t("contactIntro")}</p>
        <a href="mailto:sales@lekhavahi.in">
          <Mail size={20} aria-hidden="true" />
          sales@lekhavahi.in
        </a>
      </div>
      <ContactForm />
    </section>
  );
}
