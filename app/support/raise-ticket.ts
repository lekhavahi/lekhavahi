"use server";

import { randomBytes } from "node:crypto";
import { gstinPattern } from "./registration";
import { verifyRegistration } from "./verify-registration";
import { ticketEmail, type TicketDetails } from "./ticket-email";

type TicketState = {
  sent?: boolean;
  ticket?: string;
  values?: TicketDetails;
  error?:
    | "nameError"
    | "emailError"
    | "registeredBusinessError"
    | "gstinError"
    | "addressError"
    | "subjectError"
    | "detailsError"
    | "ticketError"
    | "mobileError"
    | "registrationMismatch"
    | "verificationUnavailable";
};

export async function raiseTicket(
  previous: TicketState,
  form: FormData,
): Promise<TicketState> {
  const field = (key: string) => String(form.get(key) ?? "").trim();
  const language = field("language");
  const values: TicketDetails = {
    name: field("name"),
    businessName: field("businessName"),
    gstin: field("gstin").toUpperCase(),
    address: field("address"),
    email: field("email"),
    mobile: field("mobile"),
    subject: field("subject"),
    details: field("details"),
    language: language === "hi" || language === "gu" ? language : "en",
  };
  const {
    name,
    email,
    mobile,
    businessName,
    gstin,
    address,
    subject,
    details,
  } = values;
  if (!name || name.length > 100 || /[\r\n]/.test(name))
    return { values, error: "nameError" };
  if (
    email.length > 254 ||
    !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)
  ) {
    return { values, error: "emailError" };
  }
  if (
    !businessName ||
    businessName.length > 100 ||
    /[\r\n]/.test(businessName)
  ) {
    return { values, error: "registeredBusinessError" };
  }
  if (!new RegExp(`^${gstinPattern}$`).test(gstin))
    return { values, error: "gstinError" };
  if (
    mobile &&
    (mobile.length > 20 ||
      !/^(?:\+?91)?[6-9]\d{9}$/.test(mobile.replace(/[\s()-]/g, "")))
  ) {
    return { values, error: "mobileError" };
  }
  if (!address || address.length > 500)
    return { values, error: "addressError" };
  if (!subject || subject.length > 120 || /[\r\n]/.test(subject))
    return { values, error: "subjectError" };
  if (!details || details.length > 3000)
    return { values, error: "detailsError" };

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const admin =
    process.env.SUPPORT_ADMIN_EMAIL?.trim() || "support@lekhavahi.in";
  if (!apiKey || !from || form.get("website"))
    return { values, error: "ticketError" };

  const verification = await verifyRegistration(values);
  if (verification !== "matched") {
    return {
      values,
      error:
        verification === "unmatched"
          ? "registrationMismatch"
          : "verificationUnavailable",
    };
  }

  const retryTicket =
    previous.error === "ticketError" &&
    previous.ticket &&
    /^LV-[A-F0-9]{12}$/.test(previous.ticket) &&
    JSON.stringify(previous.values) === JSON.stringify(values)
      ? previous.ticket
      : undefined;
  const ticket =
    retryTicket ?? `LV-${randomBytes(6).toString("hex").toUpperCase()}`;
  const failure: TicketState = { values, ticket, error: "ticketError" };
  const emails = [
    {
      from,
      to: [admin],
      reply_to: email,
      ...ticketEmail(ticket, values, true),
    },
    {
      from,
      to: [email],
      reply_to: admin,
      ...ticketEmail(ticket, values, false),
    },
  ];

  try {
    const response = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `support/${ticket}`,
      },
      body: JSON.stringify(emails),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return failure;
    const result: { data?: { id: string }[] } = await response.json();
    if (
      !Array.isArray(result.data) ||
      result.data.length !== 2 ||
      !result.data.every((item) => item?.id)
    ) {
      return failure;
    }
    return { sent: true, ticket };
  } catch {
    return failure;
  }
}
