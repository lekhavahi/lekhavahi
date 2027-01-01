"use server";

import { createHash } from "node:crypto";
import { planName } from "../pricing/plans";

export type ContactState = {
  sent?: boolean;
  error?:
    | "nameError"
    | "businessError"
    | "addressError"
    | "phoneError"
    | "messageError"
    | "sendError";
  values?: {
    name: string;
    businessName: string;
    address: string;
    phone: string;
    message: string;
  };
};

export async function sendMessage(
  _previous: ContactState,
  form: FormData,
): Promise<ContactState> {
  if (form.get("website")) return { sent: true };

  const name = String(form.get("name") ?? "").trim();
  const businessName = String(form.get("businessName") ?? "").trim();
  const address = String(form.get("address") ?? "").trim();
  const phone = String(form.get("phone") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();
  const values = { name, businessName, address, phone, message };

  if (!name || name.length > 100 || /[\r\n]/.test(name)) {
    return { values, error: "nameError" };
  }
  if (
    !businessName ||
    businessName.length > 150 ||
    /[\r\n]/.test(businessName)
  ) {
    return { values, error: "businessError" };
  }
  if (!address || address.length > 500) {
    return { values, error: "addressError" };
  }
  const digits = phone.replace(/\D/g, "");
  if (
    phone.length > 30 ||
    !/^\+?[0-9 ().-]+$/.test(phone) ||
    digits.length < 7 ||
    digits.length > 15
  ) {
    return { values, error: "phoneError" };
  }
  if (message.length > 3000) {
    return { values, error: "messageError" };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const failure: ContactState = {
    values,
    error: "sendError",
  };
  if (!apiKey || !from) return failure;

  const plan = planName(String(form.get("plan") ?? ""));
  const lines = [
    `Name: ${name}`,
    `Business name: ${businessName}`,
    `Phone: ${phone}`,
    `Business address: ${address}`,
  ];
  if (plan) lines.unshift(`Plan enquiry: ${plan}`);
  if (message) lines.push("", "Message:", message);

  const body = JSON.stringify({
    from,
    to: ["sales@lekhavahi.in"],
    subject: "LekhaVahi website enquiry",
    text: lines.join("\n"),
  });

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `contact/${createHash("sha256").update(body).digest("hex")}`,
      },
      body,
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok ? { sent: true } : failure;
  } catch {
    return failure;
  }
}
