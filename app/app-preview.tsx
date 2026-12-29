"use client";

import { useState } from "react";
import { Boxes, Calculator, ReceiptText, Wallet } from "lucide-react";
import styles from "./page.module.css";

const features = [
  {
    label: "GST summary",
    icon: Calculator,
    title: "How much GST do I owe?",
    description: "Enter the GST on your sales and the eligible input tax credit (ITC) on your purchases for the same period. Change either amount to see your estimate instantly.",
  },
  {
    label: "Invoices",
    icon: ReceiptText,
    title: "Create a GST invoice",
    description: "Add the customer and items from your stock list. LekhaVahi calculates the tax and keeps a copy of the invoice in your books.",
    example: "Sales invoice",
    reference: "INV-1042",
    rows: [
      ["Customer", "Patel Stores"],
      ["Toor dal · 20 kg", "₹3,200"],
      ["GST · 5%", "₹160"],
    ],
    total: ["Invoice total", "₹3,360"],
  },
  {
    label: "Payments",
    icon: Wallet,
    title: "See who still owes you",
    description: "Record a payment against an invoice, even when a customer pays in instalments. Check the outstanding amount before you follow up.",
    example: "Customer balance",
    reference: "Patel Stores",
    rows: [
      ["Invoice INV-1042", "₹3,360"],
      ["Payment by UPI", "₹2,000"],
      ["Cash payment", "₹500"],
    ],
    total: ["Still to collect", "₹860"],
  },
  {
    label: "Inventory",
    icon: Boxes,
    title: "Check what’s in stock",
    description: "See how purchases and sales affect the quantity of each item. Check the balance before you place your next order.",
    example: "Stock movement",
    reference: "Toor dal",
    rows: [
      ["Opening stock", "50 kg"],
      ["Purchased", "+ 40 kg"],
      ["Sold", "− 20 kg"],
    ],
    total: ["In stock", "70 kg"],
  },
];

export function AppPreview() {
  const [active, setActive] = useState(0);
  const feature = features[active];
  const [amounts, setAmounts] = useState(periods);

  return (
    <section className={styles.preview} id="preview" aria-label="App preview">
      <div className={styles.container}>
        <div className={styles.controls} role="group" aria-label="Choose a feature">
          {features.map(({ label, icon: Icon }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={active === index}
              aria-controls="example"
              onClick={() => setActive(index)}
            >
              <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
        <div id="example" aria-live={feature.rows ? "polite" : "off"}>
          <div className={styles.detail} key={feature.label}>
            <div>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
            </div>
            {feature.rows ? (
              <div className={styles.ledger}>
                <h3>{feature.example}<span>{feature.reference}</span></h3>
                <dl>
                  {[...feature.rows, feature.total].map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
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

const periods = [
  { label: "April", sales: "18400", purchases: "11200", payable: [1200, 3000, 3000] },
  { label: "Apr–Jun", sales: "58200", purchases: "35800", payable: [4400, 9000, 9000] },
];

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

function toPaise(value: string) {
  const amount = value.trim().replace(/^₹\s*/, "");
  if (!/^(?:\d+|\d{1,3}(?:,\d{2})*,\d{3})(?:\.\d{0,2})?$/.test(amount)) return null;
  const [whole, fraction = ""] = amount.replaceAll(",", "").split(".");
  if (whole.length > 12) return null;
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

function GstSummary({ amounts, setAmounts }: {
  amounts: typeof periods;
  setAmounts: (amounts: typeof periods) => void;
}) {
  const [index, setIndex] = useState(0);
  const period = amounts[index];
  const sample = periods[index];
  const sales = toPaise(period.sales);
  const purchases = toPaise(period.purchases);
  const net = sales !== null && purchases !== null ? sales - purchases : null;
  const isSample = sales === toPaise(sample.sales) && purchases === toPaise(sample.purchases);

  function update(field: "sales" | "purchases", value: string) {
    setAmounts(amounts.map((item, i) => i === index ? { ...item, [field]: value } : item));
  }

  return (
    <div className={`${styles.ledger} ${styles.gst}`}>
      <div className={styles.gstHeader}>
        <h3>GST summary</h3>
        <div className={styles.periods} role="group" aria-label="GST period">
          {periods.map((option, i) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.gstInputs}>
        <label>
          GST on sales (₹)
          <input
            inputMode="decimal"
            value={period.sales}
            onChange={(event) => update("sales", event.target.value)}
            aria-invalid={sales === null}
            aria-describedby="gst-hint"
          />
        </label>
        <label>
          Eligible purchase GST (₹)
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
        Estimated GST payable
        <strong>{net === null ? "—" : rupees.format(Math.max(net, 0) / 100)}</strong>
        {net !== null && net < 0 && (
          <span>Estimated unused credit {rupees.format(-net / 100)}</span>
        )}
      </output>
      <div className={styles.gstHelp} id="gst-hint">
        {net === null
          ? "Enter both amounts in rupees, using up to 12 digits and two decimal places. Enter 0 if none."
          : "This estimate assumes you can apply all eligible credit. Actual GST depends on how credit applies across IGST, CGST and SGST."}
      </div>
      {isSample ? (
        <details>
          <summary>See sample tax breakdown</summary>
          <dl>
            {["IGST", "CGST", "SGST"].map((label, i) => (
              <div key={label}>
                <dt>{label} payable</dt>
                <dd>{rupees.format(sample.payable[i])}</dd>
              </div>
            ))}
          </dl>
        </details>
      ) : (
        <button
          type="button"
          className={styles.reset}
          onClick={() => setAmounts(amounts.map((item, i) => i === index ? sample : item))}
        >
          Restore sample amounts
        </button>
      )}
    </div>
  );
}
