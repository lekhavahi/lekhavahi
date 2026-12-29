import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ContactForm } from "./contact-form";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact us | LekhaVahi",
  description: "Ask the LekhaVahi sales team about bookkeeping for your business.",
};

export default function ContactPage() {
  return (
    <section className={styles.contact}>
      <div className={styles.intro}>
        <h1>Contact <em>us</em></h1>
        <p>Tell us about your business and what you’d like to know about LekhaVahi.</p>
        <a href="mailto:sales@lekhavahi.in">
          <Mail size={20} aria-hidden="true" />
          sales@lekhavahi.in
        </a>
      </div>
      <ContactForm />
    </section>
  );
}
