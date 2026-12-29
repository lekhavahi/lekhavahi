import Link from "next/link";
import { Plus } from "lucide-react";
import styles from "./page.module.css";

const questions = [
  {
    question: "Can I record both sales and purchases?",
    answer: "Yes. Create a sales invoice for a customer or record a purchase from a supplier. You can add items from your inventory and enter the GST rate for each item.",
  },
  {
    question: "What if a customer pays in instalments?",
    answer: "Record each payment against the same invoice. LekhaVahi shows how much the customer has paid and what’s still outstanding.",
  },
  {
    question: "Can I manage more than one GST registration?",
    answer: "You can add multiple GST registrations in your business settings and switch between them to review each registration’s invoices and GST summary.",
  },
  {
    question: "What can I share with my accountant?",
    answer: "You can prepare reports for a chosen period, including sales and purchases, customer and supplier ledgers, and a GST summary. Available export options depend on your plan and permissions.",
  },
];

export function Questions() {
  return (
    <section className={styles.questions} id="questions" aria-labelledby="questions-title">
      <div className={styles.container}>
        <div>
          <h2 id="questions-title">Common questions</h2>
          <Link href="#support">Get help with LekhaVahi</Link>
        </div>
        <div className={styles.answers}>
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={21} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
