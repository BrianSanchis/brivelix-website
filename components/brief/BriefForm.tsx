"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { briefCopy as copy, briefSteps } from "@/content/brief";
import { site } from "@/content/site";
import { briefToSections, firstName } from "@/lib/brief-labels";
import { answersSchema, emptyAnswers, stepSchemas, type Answers } from "@/lib/brief-schema";
import { CheckIcon } from "@/components/ui/Icons";
import { FieldInput } from "./FieldInput";
import { OptionGrid } from "./OptionGrid";

type Status = "idle" | "sending" | "success" | "error";

const STORAGE_KEY = "brivelix-brief";
const QUESTION_COUNT = briefSteps.length;
const RECAP_INDEX = QUESTION_COUNT;
const CONSENT = "consent";

export function BriefForm() {
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [consent, setConsent] = useState(false);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [sentName, setSentName] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const restored = useRef(false);
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;

  // Restaure les réponses après un rechargement, puis les sauvegarde à chaque changement.
  useEffect(() => {
    startedAt.current = Date.now();
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved) as { answers?: Answers; step?: number; consent?: boolean };
        const base = emptyAnswers();
        for (const key of Object.keys(base)) {
          const v = data.answers?.[key];
          if (Array.isArray(base[key]) ? Array.isArray(v) : typeof v === "string") base[key] = v!;
        }
        // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture unique d’un stockage externe au montage
        setAnswers(base);
        setConsent(data.consent === true);
        setStep(Math.min(Math.max(0, Number(data.step) || 0), RECAP_INDEX));
      }
    } catch {
      /* stockage indisponible ou corrompu : on repart de zéro */
    }
    restored.current = true;
  }, []);

  useEffect(() => {
    if (!restored.current || status === "success") return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, step, consent }));
    } catch {
      /* quota / navigation privée */
    }
  }, [answers, step, consent, status]);

  const focusHeading = () =>
    requestAnimationFrame(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const card = cardRef.current;
      if (card && card.getBoundingClientRect().top < 80) {
        card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
      headingRef.current?.focus({ preventScroll: true });
    });

  const goTo = (next: number) => {
    setErrors({});
    setMessage("");
    setStep(next);
    focusHeading();
  };

  /** Affiche les erreurs et place le focus sur le premier élément fautif. */
  const showErrors = (errs: Record<string, string>, order: string[]) => {
    setErrors(errs);
    const first = order.find((k) => errs[k]);
    if (!first) return;
    setMessage(errs[first]);
    requestAnimationFrame(() => {
      const el =
        document.getElementById(fid(first)) ??
        document.querySelector<HTMLElement>(`[data-field="${first}"] button`);
      el?.focus();
    });
  };

  const validateStep = (index: number): boolean => {
    const s = briefSteps[index];
    const keys = [...(s.choice ? [s.choice.name] : []), ...(s.fields ?? []).map((f) => f.name)];
    const subset = Object.fromEntries(keys.map((k) => [k, answers[k]]));
    const result = stepSchemas[index].safeParse(subset);
    if (result.success) return true;
    const errs: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const k = String(issue.path[0]);
      errs[k] ??= issue.message;
    }
    showErrors(errs, keys);
    return false;
  };

  const setValue = (name: string, value: string | string[]) => {
    setAnswers((a) => ({ ...a, [name]: value }));
    if (errors[name]) {
      setErrors((e) => {
        const next = { ...e };
        delete next[name];
        return next;
      });
      setMessage("");
    }
  };

  const toggle = (stepIndex: number, id: string) => {
    const group = briefSteps[stepIndex].choice!;
    if (!group.multiple) return setValue(group.name, id);
    const list = answers[group.name] as string[];
    if (list.includes(id))
      return setValue(
        group.name,
        list.filter((x) => x !== id),
      );
    const isExclusive = group.options.find((o) => o.id === id)?.exclusive;
    const exclusiveIds = group.options.filter((o) => o.exclusive).map((o) => o.id);
    setValue(
      group.name,
      isExclusive ? [id] : [...list.filter((x) => !exclusiveIds.includes(x)), id],
    );
  };

  const submit = async () => {
    if (!consent) return showErrors({ [CONSENT]: copy.errors.consent }, [CONSENT]);
    const parsed = answersSchema.safeParse(answers);
    if (!parsed.success) {
      // Ne devrait pas arriver (chaque étape est validée) : renvoie à la première étape fautive.
      const bad = String(parsed.error.issues[0]?.path[0]);
      const idx = briefSteps.findIndex(
        (s) => s.choice?.name === bad || s.fields?.some((f) => f.name === bad),
      );
      goTo(Math.max(0, idx));
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers: parsed.data,
          consent: true,
          website: honeypot,
          startedAt: startedAt.current,
        }),
      });
      if (!res.ok) {
        setStatus("error");
        setMessage(res.status === 429 ? copy.errors.rateLimited : copy.errors.server);
        return;
      }
      setSentName(firstName(parsed.data));
      setStatus("success");
      sessionStorage.removeItem(STORAGE_KEY);
      focusHeading();
    } catch {
      setStatus("error");
      setMessage(copy.errors.server);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    if (step === RECAP_INDEX) return void submit();
    if (validateStep(step)) goTo(step + 1);
  };

  if (status === "success") {
    return (
      <div ref={cardRef} className="glass gloss mt-10 scroll-mt-28 rounded-[30px] p-6 sm:p-10">
        <span className="btn-primary gloss flex size-16 items-center justify-center rounded-2xl">
          <CheckIcon width={30} height={30} strokeWidth={2.5} />
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="mt-6 font-mono text-3xl font-extrabold">
          {copy.success.title(sentName)}
        </h2>
        <p className="text-muted mt-3 text-lg leading-relaxed">
          On étudie votre projet et on revient vers vous sous {site.responseDelay} avec une première
          estimation et des questions complémentaires si besoin.
        </p>
        <Link
          href="/"
          className="text-lilac mt-8 inline-flex min-h-11 items-center font-medium hover:text-white"
        >
          {copy.success.back}
        </Link>
      </div>
    );
  }

  const isRecap = step === RECAP_INDEX;
  const current = isRecap ? null : briefSteps[step];
  const progress = ((step + 1) / (QUESTION_COUNT + 1)) * 100;
  const titleId = fid("title");

  return (
    <div className="mt-10">
      <div className="flex items-baseline justify-between gap-4 font-mono text-sm">
        <span className="text-lilac">
          {isRecap ? copy.recap.short : `Étape ${step + 1} / ${QUESTION_COUNT}`}
        </span>
        <span className="text-right text-white/80">{current?.short ?? "Vérification"}</span>
      </div>
      <div
        role="progressbar"
        aria-label="Progression du questionnaire"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        aria-valuetext={isRecap ? "Récapitulatif" : `Étape ${step + 1} sur ${QUESTION_COUNT}`}
        className="mt-3 h-2.5 overflow-hidden rounded-full border border-white/10 bg-white/[0.06]"
      >
        <div
          className="progress-fill gloss h-full rounded-full shadow-[0_0_18px_rgba(139,92,246,0.6)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div ref={cardRef} className="mt-6 scroll-mt-28">
        <form
          noValidate
          onSubmit={onSubmit}
          aria-labelledby={titleId}
          className="glass gloss rounded-[30px] p-5 sm:p-10"
        >
          <h2
            id={titleId}
            ref={headingRef}
            tabIndex={-1}
            className="font-mono text-2xl leading-tight font-bold"
          >
            {current?.title ?? copy.recap.title}
          </h2>
          <p className="mt-2 text-white/70">{current?.help ?? copy.recap.help}</p>

          <div className="mt-7 grid gap-8">
            {current?.choice && (
              <OptionGrid
                group={current.choice}
                error={errors[current.choice.name]}
                errorId={fid(`${current.choice.name}-error`)}
                selected={([] as string[])
                  .concat(answers[current.choice.name] ?? [])
                  .filter(Boolean)}
                onToggle={(id) => toggle(step, id)}
              />
            )}
            {current?.fields && (
              <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-5">
                {current.fields.map((f) => (
                  <FieldInput
                    key={f.name}
                    field={f}
                    id={fid(f.name)}
                    value={String(answers[f.name] ?? "")}
                    error={errors[f.name]}
                    onChange={(v) => setValue(f.name, v)}
                  />
                ))}
              </div>
            )}
            {isRecap && (
              <Recap
                answers={answers}
                onEdit={goTo}
                consent={consent}
                consentId={fid(CONSENT)}
                consentError={errors[CONSENT]}
                onConsent={(v) => {
                  setConsent(v);
                  if (v) {
                    setErrors({});
                    setMessage("");
                  }
                }}
              />
            )}
          </div>

          {/* Honeypot : invisible pour les humains, rempli par les robots.
              Nom et libellé neutres pour que l’autoremplissage du navigateur
              (Chrome, Safari, gestionnaires de mots de passe) ne le cible pas. */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={fid("hp")}>Laisser ce champ vide</label>
            <input
              id={fid("hp")}
              name="bx_hp"
              type="text"
              tabIndex={-1}
              autoComplete="new-password"
              data-1p-ignore
              data-lpignore="true"
              data-bwignore
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div aria-live="assertive" role="status">
            {message && (
              <p className="mt-6 rounded-xl border border-rose-300/40 bg-rose-500/10 px-4 py-3 text-rose-100">
                {message}
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <button
              type="button"
              className="btn btn-glass glass"
              disabled={step === 0 || status === "sending"}
              onClick={() => goTo(step - 1)}
            >
              {copy.prev}
            </button>
            <button
              type="submit"
              className="btn btn-primary gloss gloss-soft"
              disabled={status === "sending"}
              aria-busy={status === "sending"}
            >
              {status === "sending" && (
                <span
                  aria-hidden
                  className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none"
                />
              )}
              {status === "sending" ? copy.sending : isRecap ? copy.submit : copy.next}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

type RecapProps = {
  answers: Answers;
  onEdit: (step: number) => void;
  consent: boolean;
  consentId: string;
  consentError?: string;
  onConsent: (v: boolean) => void;
};

function Recap({ answers, onEdit, consent, consentId, consentError, onConsent }: RecapProps) {
  return (
    <>
      <div className="grid gap-4">
        {briefToSections(answers).map((section) => (
          <section
            key={section.title}
            aria-label={section.title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-mono text-lg font-bold">{section.title}</h3>
              <button
                type="button"
                onClick={() => onEdit(section.stepIndex)}
                className="text-lilac inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium underline-offset-4 hover:text-white hover:underline"
              >
                {copy.recap.edit}
                <span className="sr-only"> : {section.title}</span>
              </button>
            </div>
            <dl className="mt-2 grid gap-2">
              {section.rows.map((r) => (
                <div key={r.label} className="grid gap-0.5 sm:grid-cols-[200px_1fr] sm:gap-4">
                  <dt className="text-sm text-white/65">{r.label}</dt>
                  <dd className="break-words whitespace-pre-wrap text-white/90">{r.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id={consentId}
            type="checkbox"
            checked={consent}
            required
            onChange={(e) => onConsent(e.target.checked)}
            aria-invalid={consentError ? true : undefined}
            aria-describedby={consentError ? `${consentId}-error` : undefined}
            className="mt-1 size-5 shrink-0 accent-[#7C3AED]"
          />
          <label htmlFor={consentId} className="leading-relaxed text-white/90">
            {copy.recap.consent} <span className="text-sm text-white/60">{copy.required}</span>
          </label>
        </div>
        <p className="mt-2 pl-8 text-sm">
          <Link
            href={copy.recap.privacyHref}
            className="text-lilac underline underline-offset-4 hover:text-white"
          >
            {copy.recap.privacy}
          </Link>
        </p>
        {consentError && (
          <p id={`${consentId}-error`} className="mt-2 pl-8 text-sm text-rose-200">
            {consentError}
          </p>
        )}
      </div>
    </>
  );
}
