import type { Option } from "@/content/brief";
import { CheckIcon } from "@/components/ui/Icons";

type Props = {
  options: readonly Option[];
  selected: readonly string[];
  multiple: boolean;
  labelledBy: string;
  onToggle: (id: string) => void;
};

export function OptionGrid({ options, selected, multiple, labelledBy, onToggle }: Props) {
  return (
    <div
      role="group"
      aria-labelledby={labelledBy}
      className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-3"
    >
      {options.map((o) => {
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
                multiple ? "rounded-md" : "rounded-full"
              } ${isOn ? "border-lilac bg-[#7C3AED]" : "border-white/40"}`}
            >
              {isOn &&
                (multiple ? (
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
  );
}
