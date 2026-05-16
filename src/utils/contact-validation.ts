import {
  CONTACT_FIELD_LIMITS,
  CONTACT_MIN_MESSAGE_LENGTH,
} from "@/constants/contact";
import type {
  ContactFieldName,
  ContactFormErrors,
  ContactFormValues,
} from "@/types/contact";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const contactFieldNames: ContactFieldName[] = [
  "name",
  "email",
  "company",
  "message",
];

export const emptyContactFormValues: ContactFormValues = {
  company: "",
  email: "",
  message: "",
  name: "",
};

export function normalizeContactFormValues(
  values: ContactFormValues,
): ContactFormValues {
  return {
    company: values.company.trim(),
    email: values.email.trim().toLowerCase(),
    message: values.message.trim(),
    name: values.name.trim(),
  };
}

export function validateContactForm(values: ContactFormValues) {
  const normalizedValues = normalizeContactFormValues(values);
  const errors: ContactFormErrors = {};

  if (!normalizedValues.name) {
    errors.name = "Escribe tu nombre.";
  }

  if (!emailPattern.test(normalizedValues.email)) {
    errors.email = "Escribe un correo válido.";
  }

  if (normalizedValues.message.length < CONTACT_MIN_MESSAGE_LENGTH) {
    errors.message = `Cuéntanos un poco más, mínimo ${CONTACT_MIN_MESSAGE_LENGTH} caracteres.`;
  }

  contactFieldNames.forEach((fieldName) => {
    const value = normalizedValues[fieldName];
    const maxLength = CONTACT_FIELD_LIMITS[fieldName];

    if (value.length > maxLength) {
      errors[fieldName] = `Este campo debe tener máximo ${maxLength} caracteres.`;
    }
  });

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
    values: normalizedValues,
  };
}

export function parseContactPayload(payload: unknown): ContactFormValues {
  if (!isRecord(payload)) {
    return emptyContactFormValues;
  }

  return {
    company: readStringValue(payload.company),
    email: readStringValue(payload.email),
    message: readStringValue(payload.message),
    name: readStringValue(payload.name),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readStringValue(value: unknown) {
  return typeof value === "string" ? value : "";
}
