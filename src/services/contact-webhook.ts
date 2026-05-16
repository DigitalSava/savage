import { CONTACT_SOURCE } from "@/constants/contact";
import type {
  ContactFormValues,
  ContactSubmissionMeta,
  ContactWebhookPayload,
} from "@/types/contact";

export class ContactWebhookError extends Error {
  constructor(
    message: string,
    readonly statusCode: number,
  ) {
    super(message);
  }
}

export async function sendContactWebhook(
  values: ContactFormValues,
  webhookUrl: string | undefined,
  meta: ContactSubmissionMeta,
) {
  if (!webhookUrl) {
    throw new ContactWebhookError("El webhook de contacto no está configurado.", 503);
  }

  const response = await fetch(webhookUrl, {
    body: JSON.stringify(buildContactWebhookPayload(values, meta)),
    headers: {
      "Content-Type": "application/json",
    },
    method: "POST",
  });

  if (!response.ok) {
    throw new ContactWebhookError("n8n no pudo procesar el mensaje.", 502);
  }
}

export function buildContactSubmissionMeta(request: Request): ContactSubmissionMeta {
  return {
    source: CONTACT_SOURCE,
    submittedAt: new Date().toISOString(),
    userAgent: request.headers.get("user-agent") ?? "unknown",
  };
}

function buildContactWebhookPayload(
  values: ContactFormValues,
  meta: ContactSubmissionMeta,
): ContactWebhookPayload {
  return {
    ...values,
    meta,
  };
}
