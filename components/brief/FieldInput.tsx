import { briefCopy, type Field } from "@/content/brief";

type Props = {
  field: Field;
  id: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

const INPUT_MODE: Partial<Record<Field["type"], "email" | "tel" | "url">> = {
  email: "email",
  tel: "tel",
  url: "url",
};

export function FieldInput({ field, id, value, error, onChange }: Props) {
  const errorId = `${id}-error`;
  const counterId = `${id}-counter`;
  const describedBy = [error ? errorId : "", field.counter ? counterId : ""]
    .filter(Boolean)
    .join(" ");
  const common = {
    id,
    name: field.name,
    value,
    required: field.required,
    maxLength: field.maxLength,
    placeholder: field.placeholder,
    autoComplete: field.autoComplete ?? "off",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    className: "field",
  } as const;

  return (
    <div className={field.type === "textarea" ? "col-span-full" : undefined}>
      <label htmlFor={id} className="mb-2 block font-medium">
        {field.label}{" "}
        <span className="text-sm font-normal text-white/60">
          {field.required ? briefCopy.required : briefCopy.optional}
        </span>
      </label>
      {field.type === "textarea" ? (
        <textarea
          {...common}
          rows={field.rows ?? 4}
          minLength={field.minLength}
          onChange={(e) => onChange(e.target.value)}
          className="field resize-y"
        />
      ) : (
        <input
          {...common}
          type={field.type}
          inputMode={INPUT_MODE[field.type]}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {field.counter && (
        <p id={counterId} className="mt-1 text-right text-xs text-white/60">
          {value.trim().length} / {field.maxLength}
          {field.minLength ? ` · ${field.minLength} min.` : ""}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-rose-200">
          {error}
        </p>
      )}
    </div>
  );
}
