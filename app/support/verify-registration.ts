import type { TicketDetails } from "./ticket-email";

export async function verifyRegistration({
  gstin,
  email,
  mobile,
}: TicketDetails) {
  const endpoint = process.env.SUPPORT_VERIFICATION_URL;
  const key = process.env.SUPPORT_VERIFICATION_KEY;
  if (!endpoint || !key) return "unavailable";

  try {
    const url = new URL(endpoint);
    url.searchParams.set("gstin", gstin);
    if (mobile) {
      url.searchParams.set("mobile", mobile);
    } else {
      url.searchParams.set("email", email);
    }
    const result = await fetch(url, {
      method: "GET",
      headers: { Authorization: `Bearer ${key}` },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (!result.ok) return "unavailable";
    const { registered } = await result.json();
    if (registered === true) return "matched";
    return registered === false ? "unmatched" : "unavailable";
  } catch {
    return "unavailable";
  }
}
