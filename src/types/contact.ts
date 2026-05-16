export type ContactFieldName = "name" | "email" | "company" | "message";

export type ContactFormValues = {
  name: string;
  email: string;
  company: string;
  message: string;
};

export type ContactFormErrors = Partial<Record<ContactFieldName, string>>;

export type ContactFormStatus = "idle" | "submitting" | "success" | "error";

export type ContactFieldConfig = {
  id: ContactFieldName;
  label: string;
  placeholder: string;
  type: "email" | "text" | "textarea";
  required: boolean;
};

export type ContactPageContent = {
  eyebrow: string;
  title: string;
  description: string;
  responseNote: string;
};

export type ContactSubmissionMeta = {
  submittedAt: string;
  source: string;
  userAgent: string;
};

export type ContactWebhookPayload = ContactFormValues & {
  meta: ContactSubmissionMeta;
};

export type ContactApiResponse = {
  ok: boolean;
  message: string;
  errors?: ContactFormErrors;
};

export type ContactFieldProps = {
  disabled: boolean;
  error?: string;
  field: ContactFieldConfig;
  onValueChange: (fieldName: ContactFieldName, value: string) => void;
  value: string;
};

export type ContactFormFeedbackProps = {
  message: string;
  status: ContactFormStatus;
};
