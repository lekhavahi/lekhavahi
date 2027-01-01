"use client";

import { useTranslation } from "@/app/i18n/language";
import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";
import styles from "./reports-preview.module.css";

const reports = [
  {
    label: "receive",
    icon: ArrowDownLeft,
    title: "receiveTitle",
    description: "receiveText",
    rows: [
      { name: "Patel Stores", note: "overdue", amount: 860 },
      { name: "Mehta Traders", note: "dueToday", amount: 12400 },
      { name: "Shree Foods", note: "due3", amount: 7200 },
    ],
    total: "totalReceive",
  },
  {
    label: "pay",
    icon: ArrowUpRight,
    title: "payTitle",
    description: "payText",
    rows: [
      { name: "Gujarat pulses", note: "dueToday", amount: 5800 },
      { name: "Surat packaging", note: "due2", amount: 2200 },
      { name: "Shah distributors", note: "due6", amount: 9500 },
    ],
    total: "totalPay",
  },
  {
    label: "flow",
    icon: Wallet,
    title: "flowTitle",
    description: "flowText",
    rows: [
      { name: "fromCustomers", note: "received", amount: 86400 },
      { name: "toSuppliers", note: "paid", amount: -52800 },
    ],
    total: "net",
  },
] as const;

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function ReportsPreview() {
  const t = useTranslation();
  const [active, setActive] = useState(0);
  const report = reports[active];
  const total = report.rows.reduce((sum, row) => sum + row.amount, 0);

  return (
    <section
      className={styles.section}
      id="reports"
      aria-label={t("reportsPreview")}
    >
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2>
            {t("due")} <em>{t("today")}</em>
          </h2>
          <p>{t("reportsText")}</p>
          <div
            className={styles.options}
            role="group"
            aria-label={t("chooseReport")}
          >
            {reports.map(({ label, icon: Icon }, index) => (
              <button
                key={label}
                type="button"
                aria-controls="sample-report"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <Icon size={18} aria-hidden="true" />
                {t(label)}
              </button>
            ))}
          </div>
        </div>
        <div id="sample-report" aria-live="polite" className={styles.report}>
          <div key={report.label} className={styles.content}>
            <h3>{t(report.title)}</h3>
            <p>{t(report.description)}</p>
            <dl>
              {report.rows.map(({ name, note, amount }) => (
                <div key={name}>
                  <dt>
                    {name === "fromCustomers" || name === "toSuppliers"
                      ? t(name)
                      : name}
                    <small>{t(note)}</small>
                  </dt>
                  <dd>{rupees.format(amount)}</dd>
                </div>
              ))}
              <div className={styles.total}>
                <dt>{t(report.total)}</dt>
                <dd>{rupees.format(total)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
