export const plans = [
  {
    id: "free",
    name: "Free",
    price: 0,
    features: ["freeInvoices", "freeLimit", "gstAndPayments", "freeStock"],
  },
  {
    id: "advance",
    name: "Advance",
    price: 159,
    features: ["advanceLimit", "advanceInvoices", "exports", "barcodes"],
  },
  {
    id: "professional",
    name: "Professional",
    price: 249,
    features: [
      "professionalLimit",
      "professionalInvoices",
      "reconcile",
      "customReports",
    ],
  },
] as const;

export function planName(id: string | null) {
  if (id === "custom") return "Custom";
  return plans.find((plan) => plan.id === id)?.name;
}
