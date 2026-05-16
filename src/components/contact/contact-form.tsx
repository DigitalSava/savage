"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { ContactField } from "@/components/contact/contact-field";
import { ContactFormFeedback } from "@/components/contact/contact-form-feedback";
import { CONTACT_API_ENDPOINT } from "@/constants/contact";
import { contactFields, contactPageContent } from "@/data/contact";
import type {
  ContactApiResponse,
  ContactFieldName,
  ContactFormErrors,
  ContactFormStatus,
  ContactFormValues,
} from "@/types/contact";
import {
  emptyContactFormValues,
  validateContactForm,
} from "@/utils/contact-validation";

const initialFeedback = "Completa los campos principales para iniciar la conversación.";

export function ContactForm() {
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [feedback, setFeedback] = useState(initialFeedback);
  const [status, setStatus] = useState<ContactFormStatus>("idle");
  const [values, setValues] = useState(emptyContactFormValues);

  const isSubmitting = status === "submitting";

  function handleValueChange(fieldName: ContactFieldName, value: string) {
    setValues((currentValues) => ({
      ...currentValues,
      [fieldName]: value,
    }));
    setErrors((currentErrors) => ({
      ...currentErrors,
      [fieldName]: undefined,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateContactForm(values);

    if (!validation.isValid) {
      setErrors(validation.errors);
      setFeedback("Revisa los campos marcados antes de enviar.");
      setStatus("error");
      return;
    }

    await submitContactForm(validation.values);
  }

  async function submitContactForm(submittedValues: ContactFormValues) {
    setErrors({});
    setFeedback("Enviando mensaje al estudio...");
    setStatus("submitting");

    try {
      const response = await fetch(CONTACT_API_ENDPOINT, {
        body: JSON.stringify(submittedValues),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      });
      const data = await readContactResponse(response);

      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setFeedback(data.message);
        setStatus("error");
        return;
      }

      setFeedback(data.message);
      setStatus("success");
      setValues(emptyContactFormValues);
    } catch {
      setFeedback("No pudimos enviar el mensaje. Intenta nuevamente.");
      setStatus("error");
    }
  }

  return (
    <form
      className="border border-white/10 bg-zinc-950/60 p-5 sm:p-8"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="space-y-6">
        {contactFields.map((field) => (
          <ContactField
            disabled={isSubmitting}
            error={errors[field.id]}
            field={field}
            key={field.id}
            onValueChange={handleValueChange}
            value={values[field.id]}
          />
        ))}
      </div>
      <button
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-zinc-50 px-6 text-sm font-medium text-black outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-zinc-50 focus-visible:ring-offset-4 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-50"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Enviando..." : "Enviar mensaje"}
      </button>
      <div className="mt-5 space-y-3">
        <ContactFormFeedback message={feedback} status={status} />
        <p className="text-xs leading-5 text-zinc-600">
          {contactPageContent.responseNote}
        </p>
      </div>
    </form>
  );
}

async function readContactResponse(response: Response): Promise<ContactApiResponse> {
  try {
    return await response.json();
  } catch {
    return {
      message: "Respuesta inválida del servidor.",
      ok: false,
    };
  }
}
