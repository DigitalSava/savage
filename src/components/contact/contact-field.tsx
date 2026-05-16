import type { ContactFieldProps } from "@/types/contact";

const fieldBaseClassName =
  "w-full border-b border-white/15 bg-transparent py-3 text-base text-zinc-50 outline-none transition-colors placeholder:text-zinc-700 focus:border-zinc-50 disabled:cursor-not-allowed disabled:opacity-60";

export function ContactField({
  disabled,
  error,
  field,
  onValueChange,
  value,
}: ContactFieldProps) {
  const errorId = `${field.id}-error`;

  return (
    <div>
      <label className="text-sm font-medium text-zinc-300" htmlFor={field.id}>
        {field.label}
      </label>
      {field.type === "textarea" ? (
        <textarea
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          className={`${fieldBaseClassName} min-h-36 resize-y`}
          disabled={disabled}
          id={field.id}
          name={field.id}
          onChange={(event) => onValueChange(field.id, event.target.value)}
          placeholder={field.placeholder}
          required={field.required}
          value={value}
        />
      ) : (
        <input
          aria-describedby={error ? errorId : undefined}
          aria-invalid={Boolean(error)}
          className={fieldBaseClassName}
          disabled={disabled}
          id={field.id}
          name={field.id}
          onChange={(event) => onValueChange(field.id, event.target.value)}
          placeholder={field.placeholder}
          required={field.required}
          type={field.type}
          value={value}
        />
      )}
      {error ? (
        <p className="mt-2 text-sm text-red-300" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
