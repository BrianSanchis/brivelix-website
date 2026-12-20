import type { ChoiceGroup } from "@/content/brief";
import { briefCopy } from "@/content/brief";
import { CheckIcon } from "@/components/ui/Icons";

type Props = {
  group: ChoiceGroup;
  selected: readonly string[];
  error?: string;
  errorId: string;
  onToggle: (id: string) => void;
};

export function OptionGrid({ group, selected, error, errorId, onToggle }: Props) {
  const required = group.required !== false;
  return (
    <fieldset
      data-field={group.name}
      aria-describedby={error ? errorId : undefined}
      className="min-w-0"
    >
      <legend className="mb-3 font-medium">
        {group.legend}{" "}
        <span className="text-sm font-normal text-white/60">
          {required ? briefCopy.required : briefCopy.optional}
        </span>
      </legend>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-3">
        {group.options.map((o) => {
          const isOn = selected.includes(o.id);
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={isOn}
              onClick={() => onToggle(o.id)}
              className="option flex min-h-[64px] items-start gap-3 rounded-2xl p-4 text-left"
            >
              <span
                aria-hidden
                className={`mt-0.5 flex size-5 shrink-0 items-center justify-center border ${
                  group.multiple ? "rounded-md" : "rounded-full"
                } ${isOn ? "border-lilac bg-[#7C3AED]" : "border-white/40"}`}
              >
                {isOn &&
                  (group.multiple ? (
                    <CheckIcon width={14} height={14} strokeWidth={3} />
                  ) : (
                    <span className="size-2 rounded-full bg-white" />
                  ))}
              </span>
              <span>
                <span className="block font-semibold">{o.label}</span>
                {o.hint && <span className="mt-1 block text-sm text-white/70">{o.hint}</span>}
              </span>
            </button>
          );
        })}
      </div>
      {error && (
        <p id={errorId} className="mt-3 text-sm text-rose-200">
          {error}
        </p>
      )}
    </fieldset>
  );
}
