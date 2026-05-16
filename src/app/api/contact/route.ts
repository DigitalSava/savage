import { siteConfig } from "@/config/site";
import {
  buildContactSubmissionMeta,
  ContactWebhookError,
  sendContactWebhook,
} from "@/services/contact-webhook";
import type { ContactApiResponse } from "@/types/contact";
import { parseContactPayload, validateContactForm } from "@/utils/contact-validation";

export async function POST(request: Request) {
  const payload = await readRequestPayload(request);
  const parsedValues = parseContactPayload(payload);
  const validation = validateContactForm(parsedValues);

  if (!validation.isValid) {
    const response: ContactApiResponse = {
      errors: validation.errors,
      message: "Revisa los campos marcados antes de enviar.",
      ok: false,
    };

    return Response.json(response, { status: 400 });
  }

  try {
    await sendContactWebhook(
      validation.values,
      process.env[siteConfig.contact.webhookEnv],
      buildContactSubmissionMeta(request),
    );

    const response: ContactApiResponse = {
      message: "Mensaje enviado. Te responderemos pronto.",
      ok: true,
    };

    return Response.json(response);
  } catch (error) {
    return handleContactError(error);
  }
}

async function readRequestPayload(request: Request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

function handleContactError(error: unknown) {
  if (error instanceof ContactWebhookError) {
    const response: ContactApiResponse = {
      message: error.message,
      ok: false,
    };

    return Response.json(response, { status: error.statusCode });
  }

  const response: ContactApiResponse = {
    message: "No pudimos enviar el mensaje. Intenta nuevamente.",
    ok: false,
  };

  return Response.json(response, { status: 500 });
}
