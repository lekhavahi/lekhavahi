import type { Metadata } from "next";
import { Pricing } from "./pricing";

export const metadata: Metadata = {
  title: "Pricing | LekhaVahi",
  description:
    "Compare LekhaVahi Free, Advance at ₹159 per month and Professional at ₹249 per month, or ask our sales team for a custom plan.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return <Pricing />;
}
