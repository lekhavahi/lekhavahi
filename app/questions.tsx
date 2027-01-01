"use client";

import { useTranslation } from "@/app/i18n/language";
import Link from "next/link";
import { Plus } from "lucide-react";
import styles from "./page.module.css";

const questions = [
  {
    question: "faq1",
    answer: "answer1",
  },
  {
    question: "faq2",
    answer: "answer2",
  },
  {
    question: "faq3",
    answer: "answer3",
  },
  {
    question: "faq4",
    answer: "answer4",
  },
] as const;

export function Questions() {
  const t = useTranslation();
  return (
    <section
      className={styles.questions}
      id="questions"
      aria-labelledby="questions-title"
    >
      <div className={styles.container}>
        <div>
          <h2 id="questions-title">{t("questions")}</h2>
          <Link href="/support">{t("getHelp")}</Link>
        </div>
        <div className={styles.answers}>
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>
                {t(question)}
                <Plus size={21} aria-hidden="true" />
              </summary>
              <p>{t(answer)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
