import type { Metadata } from "next";
import { SupportForm } from "./support-form";

export const metadata: Metadata = {
  title: "Support | LekhaVahi",
  description:
    "Raise a support ticket for help with your LekhaVahi account, invoices, payments, inventory or GST summary.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return <SupportForm />;
}
