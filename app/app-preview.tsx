"use client";

import { useTranslation } from "@/app/i18n/language";
import { useState } from "react";
import { Boxes, Calculator, ReceiptText, Wallet } from "lucide-react";
import { SampleInvoice } from "./sample-invoice";
import styles from "./page.module.css";

const features = [
  {
    label: "gst",
    icon: Calculator,
    title: "gstTitle",
    description: "gstText",
  },
  {
    label: "invoices",
    icon: ReceiptText,
    title: "invoiceTitle",
    description: "invoiceText",
    example: "invoice",
    reference: "INV-1042",
    rows: [
      ["customer", "Patel Stores"],
      ["dal", "₹3,200"],
      ["gstRate", "₹160"],
    ],
    total: ["invoiceTotal", "₹3,360"],
  },
  {
    label: "payments",
    icon: Wallet,
    title: "paymentTitle",
    description: "paymentText",
    example: "balance",
    reference: "Patel Stores",
    rows: [
      ["bill", "₹3,360"],
      ["upi", "₹2,000"],
      ["cash", "₹500"],
    ],
    total: ["collect", "₹860"],
  },
  {
    label: "stock",
    icon: Boxes,
    title: "stockTitle",
    description: "stockText",
    example: "movement",
    reference: "dal",
    rows: [
      ["initial", "50 kg"],
      ["bought", "+ 40 kg"],
      ["sold", "− 20 kg"],
    ],
    total: ["available", "70 kg"],
  },
] as const;

export function AppPreview() {
  const t = useTranslation();
  const [active, setActive] = useState(0);
  const feature = features[active];
  const [amounts, setAmounts] = useState(periods);

  return (
    <section className={styles.preview} id="preview" aria-label={t("preview")}>
      <div className={styles.container}>
        <div
          className={styles.controls}
          role="group"
          aria-label={t("chooseFeature")}
        >
          {features.map(({ label, icon: Icon }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={active === index}
              aria-controls="example"
              onClick={() => setActive(index)}
            >
              <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
              {t(label)}
            </button>
          ))}
        </div>
        <div id="example" aria-live={"rows" in feature ? "polite" : "off"}>
          <div className={styles.detail} key={feature.label}>
            <div>
              <h2>{t(feature.title)}</h2>
              <p>{t(feature.description)}</p>
              {feature.label === "invoices" && <SampleInvoice />}
            </div>
            {"rows" in feature ? (
              <div className={styles.ledger}>
                <h3>
                  {t(feature.example)}
                  <span>
                    {feature.reference === "dal" ? t("dal") : feature.reference}
                  </span>
                </h3>
                <dl>
                  {[...feature.rows, feature.total].map(([label, value]) => (
                    <div key={label}>
                      <dt>
                        {t(label)}
                        {label === "dal" && ` · 20 ${t("kg")}`}
                        {label === "bill" && " INV-1042"}
                      </dt>
                      <dd>{value.replace("kg", t("kg"))}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : (
              <GstSummary amounts={amounts} setAmounts={setAmounts} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

type Period = {
  label: "april" | "quarter";
  sales: string;
  purchases: string;
  payable: readonly number[];
};

const periods: Period[] = [
  {
    label: "april",
    sales: "18400",
    purchases: "11200",
    payable: [1200, 3000, 3000],
  },
  {
    label: "quarter",
    sales: "58200",
    purchases: "35800",
    payable: [4400, 9000, 9000],
  },
];

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

function toPaise(value: string) {
  const amount = value.trim().replace(/^₹\s*/, "");
  if (!/^(?:\d+|\d{1,3}(?:,\d{2})*,\d{3})(?:\.\d{0,2})?$/.test(amount))
    return null;
  const [whole, fraction = ""] = amount.replaceAll(",", "").split(".");
  if (whole.length > 12) return null;
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

function GstSummary({
  amounts,
  setAmounts,
}: {
  amounts: Period[];
  setAmounts: (amounts: Period[]) => void;
}) {
  const t = useTranslation();
  const [index, setIndex] = useState(0);
  const period = amounts[index];
  const sample = periods[index];
  const sales = toPaise(period.sales);
  const purchases = toPaise(period.purchases);
  const net = sales !== null && purchases !== null ? sales - purchases : null;
  const isSample =
    sales === toPaise(sample.sales) && purchases === toPaise(sample.purchases);

  function update(field: "sales" | "purchases", value: string) {
    setAmounts(
      amounts.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    );
  }

  return (
    <div className={`${styles.ledger} ${styles.gst}`}>
      <div className={styles.gstHeader}>
        <h3>{t("gst")}</h3>
        <div className={styles.periods} role="group" aria-label={t("period")}>
          {periods.map((option, i) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {t(option.label)}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.gstInputs}>
        <label>
          {t("salesGst")}
          <input
            inputMode="decimal"
            value={period.sales}
            onChange={(event) => update("sales", event.target.value)}
            aria-invalid={sales === null}
            aria-describedby="gst-hint"
          />
        </label>
        <label>
          {t("purchaseGst")}
          <input
            inputMode="decimal"
            value={period.purchases}
            onChange={(event) => update("purchases", event.target.value)}
            aria-invalid={purchases === null}
            aria-describedby="gst-hint"
          />
        </label>
      </div>
      <output className={styles.estimate}>
        {t("estimate")}
        <strong>
          {net === null ? "—" : rupees.format(Math.max(net, 0) / 100)}
        </strong>
        {net !== null && net < 0 && (
          <span>
            {t("unused")} {rupees.format(-net / 100)}
          </span>
        )}
      </output>
      <div className={styles.gstHelp} id="gst-hint">
        {net === null ? t("invalid") : t("gstHint")}
      </div>
      {isSample ? (
        <details>
          <summary>{t("breakdown")}</summary>
          <dl>
            {["IGST", "CGST", "SGST"].map((label, i) => (
              <div key={label}>
                <dt>
                  {label} {t("payable")}
                </dt>
                <dd>{rupees.format(sample.payable[i])}</dd>
              </div>
            ))}
          </dl>
        </details>
      ) : (
        <button
          type="button"
          className={styles.reset}
          onClick={() =>
            setAmounts(amounts.map((item, i) => (i === index ? sample : item)))
          }
        >
          {t("reset")}
        </button>
      )}
    </div>
  );
}
