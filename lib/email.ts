type EmailPayload = {
  to: string;
  subject: string;
  html: string;
};

export async function sendEmail(payload: EmailPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "Trust <onboarding@resend.dev>";

  if (!apiKey) {
    console.log("[email skipped — set RESEND_API_KEY]", payload.to, payload.subject);
    return false;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
      }),
    });
    return res.ok;
  } catch (error) {
    console.error("sendEmail failed:", error);
    return false;
  }
}

export async function notifyFriendRequest(
  addresseeEmail: string,
  requesterName: string
) {
  await sendEmail({
    to: addresseeEmail,
    subject: `${requesterName} sent you a friend request on Trust`,
    html: `<p><strong>${requesterName}</strong> wants to connect on Trust. Log in to approve the request.</p>`,
  });
}

export function getContactInboxEmail(): string | null {
  return process.env.CONTACT_EMAIL || process.env.SUPPORT_EMAIL || null;
}

export async function notifyContactRequest(payload: {
  name: string;
  email: string;
  message: string;
  locale: string;
}) {
  const inbox = getContactInboxEmail();
  if (!inbox) {
    console.log("[contact request — set CONTACT_EMAIL]", payload.email, payload.message);
    return false;
  }

  return sendEmail({
    to: inbox,
    subject: `Trust contact: ${payload.name}`,
    html: `
      <p><strong>Name:</strong> ${payload.name}</p>
      <p><strong>Email:</strong> ${payload.email}</p>
      <p><strong>Language:</strong> ${payload.locale}</p>
      <p><strong>Message:</strong></p>
      <p>${payload.message.replace(/\n/g, "<br>")}</p>
    `,
  });
}

export async function notifySavedProfessionalActivity(
  userEmail: string,
  professionalName: string,
  friendName: string
) {
  await sendEmail({
    to: userEmail,
    subject: `New recommendation for ${professionalName}`,
    html: `<p><strong>${friendName}</strong> recommended <strong>${professionalName}</strong> — a professional you saved on Trust.</p>`,
  });
}
