import type { ChoiceGroup } from "@/content/brief";
import { briefCopy } from "@/content/brief";
import { CheckIcon } from "@/components/ui/Icons";

type Props = {
  group: ChoiceGroup;
  selected: readonly string[];
  error?: string;
  errorId: string;
  /** Préfixe unique des identifiants (plusieurs formulaires sur une page). */
  idPrefix: string;
  onToggle: (id: string) => void;
};

/**
 * Groupe d’options : de vrais boutons radio (choix unique) ou cases à cocher
 * (choix multiple), visuellement masqués sous des cartes cliquables. Les lecteurs
 * d’écran annoncent ainsi le bon type de choix, et les flèches du clavier
 * fonctionnent dans un groupe radio.
 */
export function OptionGrid({ group, selected, error, errorId, idPrefix, onToggle }: Props) {
  const required = group.required !== false;
  const type = group.multiple ? "checkbox" : "radio";
  return (
    <fieldset
      data-field={group.name}
      aria-describedby={error ? errorId : undefined}
      aria-invalid={error ? true : undefined}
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
          const inputId = `${idPrefix}-${group.name}-${o.id}`;
          return (
            <label
              key={o.id}
              htmlFor={inputId}
              className="option flex min-h-[64px] cursor-pointer items-start gap-3 rounded-2xl p-4 text-left"
            >
              <input
                id={inputId}
                type={type}
                name={group.name}
                value={o.id}
                checked={isOn}
                onChange={() => onToggle(o.id)}
                className="sr-only"
              />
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
            </label>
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
