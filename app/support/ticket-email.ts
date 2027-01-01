import { messages } from "../i18n/messages";

export type TicketDetails = {
  name: string;
  businessName: string;
  gstin: string;
  address: string;
  email: string;
  mobile: string;
  subject: string;
  details: string;
  language: keyof typeof messages.ticketIntro;
};

function escapeHtml(value: string) {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (char) => entities[char]);
}

export function ticketEmail(
  ticket: string,
  values: TicketDetails,
  admin: boolean,
) {
  const language = admin ? "en" : values.language;
  const title = admin ? "New support ticket" : messages.ticketCreated[language];
  const intro = admin
    ? `GSTIN and registered ${values.mobile ? "mobile" : "email"} matched an active LekhaVahi registration. Verify the requester’s identity before sharing account information.`
    : messages.ticketConfirmation[language];
  const fields = [
    [messages.name[language], values.name],
    [messages.ticketEmail[language], values.email],
    ...(values.mobile ? [[messages.phone[language], values.mobile]] : []),
    [messages.registeredBusiness[language], values.businessName],
    ["GSTIN", values.gstin],
    [messages.registeredAddress[language], values.address],
    [messages.ticketSubject[language], values.subject],
    [messages.ticketDetails[language], values.details],
  ];
  const label = messages.ticketNumber[language];
  const text = [
    "LekhaVahi",
    title,
    `${label}: ${ticket}`,
    ...fields.map(([key, value]) => `${key}: ${value}`),
    intro,
  ].join("\n\n");

  const rows = fields
    .map(
      ([key, value]) => `
    <tr><td style="padding:14px 0;border-top:1px solid #d9ded5">
      <div style="font-size:13px;color:#357568;font-weight:bold">${key}</div>
      <div style="margin-top:5px;overflow-wrap:anywhere;word-break:break-word">${escapeHtml(value).replace(/\r?\n/g, "<br>")}</div>
    </td></tr>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="${language}"><body style="margin:0;background:#f6f1e7;color:#142f2d;font:16px/1.55 Arial,sans-serif">
  <div style="max-width:560px;margin:auto;padding:24px 12px">
    <div style="background:#142f2d;color:#f6f1e7;padding:20px 24px;border-radius:14px 14px 0 0">
      <strong style="font-size:22px">LekhaVahi</strong>
      <span lang="gu" style="color:#d5af76;margin-left:10px">લેખાવહી</span>
    </div>
    <div style="background:#fffefa;padding:24px;border-radius:0 0 14px 14px">
      <h1 style="font:normal 26px/1.3 Georgia,serif;margin:0 0 16px">${title}</h1>
      <div style="background:#e3ede7;padding:16px;border-radius:8px">
        ${label}<br><strong style="font-size:22px;color:#142f2d">${ticket}</strong>
      </div>
      <p style="color:#354b46">${intro}</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed;color:#142f2d;font:16px/1.55 Arial,sans-serif">
        ${rows}
      </table>
    </div>
  </div>
</body></html>`;

  return { subject: `[${ticket}] LekhaVahi · ${title}`, text, html };
}
