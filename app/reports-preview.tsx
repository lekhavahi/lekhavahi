"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";
import styles from "./reports-preview.module.css";

const reports = [
  {
    label: "To receive",
    icon: ArrowDownLeft,
    title: "Who owes you money?",
    description: "Check which customer invoices are overdue and which are due next. See the balance after each part payment.",
    rows: [
      { name: "Patel Stores", note: "Overdue by 5 days", amount: 860 },
      { name: "Mehta Traders", note: "Due today", amount: 12400 },
      { name: "Shree Foods", note: "Due in 3 days", amount: 7200 },
    ],
    total: "Total to receive",
  },
  {
    label: "To pay",
    icon: ArrowUpRight,
    title: "Which bills are due?",
    description: "See your outstanding purchases by supplier. Plan payments around the due dates on your bills.",
    rows: [
      { name: "Gujarat pulses", note: "Due today", amount: 5800 },
      { name: "Surat packaging", note: "Due in 2 days", amount: 2200 },
      { name: "Shah distributors", note: "Due in 6 days", amount: 9500 },
    ],
    total: "Total to pay",
  },
  {
    label: "Cash flow",
    icon: Wallet,
    title: "How much came in?",
    description: "Compare the payments you received with what you paid suppliers. See the net change for the period you choose.",
    rows: [
      { name: "Customer payments", note: "Received in April", amount: 86400 },
      { name: "Supplier payments", note: "Paid in April", amount: -52800 },
    ],
    total: "Net cash flow",
  },
];

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function ReportsPreview() {
  const [active, setActive] = useState(0);
  const report = reports[active];
  const total = report.rows.reduce((sum, row) => sum + row.amount, 0);

  return (
    <section className={styles.section} id="reports" aria-label="Reports preview">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2>What’s due <em>today?</em></h2>
          <p>Start with the numbers that matter at the shop counter. Choose a report to see how LekhaVahi tracks your money.</p>
          <div className={styles.options} role="group" aria-label="Choose a report">
            {reports.map(({ label, icon: Icon }, index) => (
              <button
                key={label}
                type="button"
                aria-controls="sample-report"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <Icon size={18} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </div>
        <div id="sample-report" aria-live="polite" className={styles.report}>
          <div key={report.label} className={styles.content}>
            <h3>{report.title}</h3>
            <p>{report.description}</p>
            <dl>
              {report.rows.map(({ name, note, amount }) => (
                <div key={name}>
                  <dt>{name}<small>{note}</small></dt>
                  <dd>{rupees.format(amount)}</dd>
                </div>
              ))}
              <div className={styles.total}>
                <dt>{report.total}</dt>
                <dd>{rupees.format(total)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
