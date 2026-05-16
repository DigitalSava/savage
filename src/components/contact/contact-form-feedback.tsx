import type { ContactFormFeedbackProps } from "@/types/contact";

const statusClassNames = {
  error: "border-red-400/30 bg-red-950/30 text-red-200",
  idle: "border-white/10 bg-zinc-950 text-zinc-500",
  submitting: "border-white/10 bg-zinc-950 text-zinc-300",
  success: "border-emerald-400/30 bg-emerald-950/30 text-emerald-200",
};

export function ContactFormFeedback({
  message,
  status,
}: ContactFormFeedbackProps) {
  return (
    <p
      aria-live="polite"
      className={`min-h-12 border px-4 py-3 text-sm leading-6 ${statusClassNames[status]}`}
    >
      {message}
    </p>
  );
}
