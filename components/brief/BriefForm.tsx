"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import {
  briefCopy as copy,
  budgets,
  features,
  projectTypes,
  stages,
  timelines,
  type Option,
} from "@/content/brief";
import { site } from "@/content/site";
import { briefToRows } from "@/lib/brief-labels";
import { briefSchema, LIMITS, stepSchemas, type Brief } from "@/lib/brief-schema";
import { CheckIcon } from "@/components/ui/Icons";
import { OptionGrid } from "./OptionGrid";

type Answers = {
  projectTypes: string[];
  stage: string;
  features: string[];
  budget: string;
  timeline: string;
  description: string;
  name: string;
  company: string;
  email: string;
};

type ContactField = "description" | "name" | "company" | "email";
type Status = "idle" | "sending" | "success" | "error";

const EMPTY: Answers = {
  projectTypes: [],
  stage: "",
  features: [],
  budget: "",
  timeline: "",
  description: "",
  name: "",
  company: "",
  email: "",
};

const STORAGE_KEY = "solvix-brief";
const TOTAL = copy.steps.length;

type ChoiceStep = {
  key: "projectTypes" | "stage" | "features" | "budget" | "timeline";
  options: readonly Option[];
  multiple: boolean;
};

const CHOICE_STEPS: ChoiceStep[] = [
  { key: "projectTypes", options: projectTypes, multiple: true },
  { key: "stage", options: stages, multiple: false },
  { key: "features", options: features, multiple: true },
  { key: "budget", options: budgets, multiple: false },
  { key: "timeline", options: timelines, multiple: false },
];

export function BriefForm() {
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [sent, setSent] = useState<Brief | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const restored = useRef(false);
  const uid = useId();

  // Restaure les réponses (rechargement de page) puis les sauvegarde à chaque changement.
  useEffect(() => {
    startedAt.current = Date.now();
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved) as { answers?: Partial<Answers>; step?: number };
        // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture unique d’un stockage externe au montage
        setAnswers({ ...EMPTY, ...data.answers });
        setStep(Math.min(Math.max(0, Number(data.step) || 0), TOTAL - 1));
      }
    } catch {
      /* stockage indisponible ou corrompu : on repart de zéro */
    }
    restored.current = true;
  }, []);

  useEffect(() => {
    if (!restored.current || status === "success") return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, step }));
    } catch {
      /* quota / navigation privée */
    }
  }, [answers, step, status]);

  const goTo = (next: number) => {
    setError("");
    setStep(next);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const validateStep = (): boolean => {
    if (step < CHOICE_STEPS.length) {
      const { key, multiple } = CHOICE_STEPS[step];
      const ok = stepSchemas[key].safeParse(answers[key]).success;
      if (!ok) setError(multiple ? copy.errors.pick : copy.errors.pickOne);
      return ok;
    }
    const errs: Partial<Record<ContactField, string>> = {};
    (["description", "name", "company", "email"] as const).forEach((f) => {
      const r = stepSchemas[f].safeParse(answers[f]);
      if (!r.success) errs[f] = r.error.issues[0]?.message ?? "Champ invalide.";
    });
    setFieldErrors(errs);
    const count = Object.keys(errs).length;
    if (count > 0) {
      setError(count === 1 ? "Un champ est à corriger." : `${count} champs sont à corriger.`);
      return false;
    }
    setError("");
    return true;
  };

  const toggle = (key: ChoiceStep["key"], id: string, multiple: boolean) => {
    setError("");
    setAnswers((a) => {
      if (!multiple) return { ...a, [key]: id };
      const list = a[key] as string[];
      return { ...a, [key]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id] };
    });
  };

  const setField = (f: ContactField, value: string) => {
    setAnswers((a) => ({ ...a, [f]: value }));
    if (fieldErrors[f]) setFieldErrors((e) => ({ ...e, [f]: undefined }));
  };

  const submit = async () => {
    const parsed = briefSchema.safeParse(answers);
    if (!parsed.success) {
      setError(copy.errors.pick);
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brief: parsed.data,
          website: honeypot,
          startedAt: startedAt.current,
        }),
      });
      if (!res.ok) {
        setStatus("error");
        setError(res.status === 429 ? copy.errors.rateLimited : copy.errors.server);
        return;
      }
      setSent(parsed.data);
      setStatus("success");
      sessionStorage.removeItem(STORAGE_KEY);
      window.scrollTo({ top: 0 });
      requestAnimationFrame(() => headingRef.current?.focus());
    } catch {
      setStatus("error");
      setError(copy.errors.server);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending" || !validateStep()) return;
    if (step < TOTAL - 1) goTo(step + 1);
    else void submit();
  };

  if (status === "success" && sent) {
    return (
      <div className="glass gloss mt-10 rounded-[30px] p-6 sm:p-10">
        <span className="btn-primary gloss flex size-16 items-center justify-center rounded-2xl">
          <CheckIcon width={30} height={30} strokeWidth={2.5} />
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="mt-6 font-mono text-3xl font-extrabold">
          {copy.success.title}
        </h2>
        <p className="text-muted mt-3 text-lg leading-relaxed">
          On étudie votre projet et on revient vers vous sous {site.responseDelay} avec une première
          estimation.
        </p>
        <h3 className="mt-8 font-mono text-lg font-bold">{copy.success.recap}</h3>
        <dl className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/10">
          {briefToRows(sent).map((r) => (
            <div key={r.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[170px_1fr] sm:gap-4">
              <dt className="text-lilac text-sm font-medium">{r.label}</dt>
              <dd className="break-words whitespace-pre-wrap text-white/90">{r.value}</dd>
            </div>
          ))}
        </dl>
        <Link
          href="/"
          className="text-lilac mt-8 inline-flex min-h-11 items-center font-medium hover:text-white"
        >
          {copy.success.back}
        </Link>
      </div>
    );
  }

  const current = copy.steps[step];
  const progress = ((step + 1) / TOTAL) * 100;
  const questionId = `${uid}-question`;
  const isLast = step === TOTAL - 1;
  const choice = CHOICE_STEPS[step];

  return (
    <div className="mt-10">
      <div className="flex items-baseline justify-between gap-4 font-mono text-sm">
        <span className="text-lilac">
          Étape {step + 1} / {TOTAL}
        </span>
        <span className="text-white/80">{current.name}</span>
      </div>
      <div
        role="progressbar"
        aria-label="Progression du questionnaire"
        aria-valuemin={1}
        aria-valuemax={TOTAL}
        aria-valuenow={step + 1}
        aria-valuetext={`Étape ${step + 1} sur ${TOTAL}`}
        className="mt-3 h-2.5 overflow-hidden rounded-full border border-white/10 bg-white/[0.06]"
      >
        <div
          className="progress-fill gloss h-full rounded-full shadow-[0_0_18px_rgba(139,92,246,0.6)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      <form noValidate onSubmit={onSubmit} className="glass gloss mt-6 rounded-[30px] p-5 sm:p-10">
        <h2
          id={questionId}
          ref={headingRef}
          tabIndex={-1}
          className="font-mono text-2xl leading-tight font-bold sm:text-[28px]"
        >
          {current.question}
        </h2>
        <p className="mt-2 text-white/70">{current.hint}</p>

        <div className="mt-7">
          {choice ? (
            <OptionGrid
              options={choice.options}
              multiple={choice.multiple}
              labelledBy={questionId}
              selected={
                choice.multiple
                  ? (answers[choice.key] as string[])
                  : [answers[choice.key] as string].filter(Boolean)
              }
              onToggle={(id) => toggle(choice.key, id, choice.multiple)}
            />
          ) : (
            <ContactFields answers={answers} errors={fieldErrors} onChange={setField} uid={uid} />
          )}
        </div>

        {/* Honeypot : invisible pour les humains, rempli par les robots. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${uid}-website`}>Site web</label>
          <input
            id={`${uid}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div aria-live="assertive" role="status" className="min-h-6">
          {error && (
            <p className="mt-5 rounded-xl border border-rose-300/40 bg-rose-500/10 px-4 py-3 text-rose-100">
              {error}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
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
            {status === "sending" ? copy.sending : isLast ? copy.submit : copy.next}
          </button>
        </div>
      </form>
    </div>
  );
}

type ContactProps = {
  answers: Answers;
  errors: Partial<Record<ContactField, string>>;
  onChange: (f: ContactField, v: string) => void;
  uid: string;
};

function ContactFields({ answers, errors, onChange, uid }: ContactProps) {
  const id = (f: string) => `${uid}-${f}`;
  const err = (f: ContactField) =>
    errors[f] ? (
      <p id={id(`${f}-error`)} className="mt-2 text-sm text-rose-200">
        {errors[f]}
      </p>
    ) : null;
  const a11y = (f: ContactField) => ({
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? id(`${f}-error`) : undefined,
  });

  return (
    <div className="grid gap-5">
      <div>
        <label htmlFor={id("description")} className="mb-2 block font-medium">
          {copy.fields.description} <span aria-hidden>*</span>
        </label>
        <textarea
          id={id("description")}
          name="description"
          required
          rows={6}
          minLength={LIMITS.description.min}
          maxLength={LIMITS.description.max}
          placeholder={copy.fields.descriptionPlaceholder}
          value={answers.description}
          onChange={(e) => onChange("description", e.target.value)}
          className="field resize-y"
          {...a11y("description")}
        />
        <p className="mt-1 text-right text-xs text-white/60">
          {answers.description.length} / {LIMITS.description.max}
        </p>
        {err("description")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="mb-2 block font-medium">
            {copy.fields.name} <span aria-hidden>*</span>
          </label>
          <input
            id={id("name")}
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={LIMITS.name}
            value={answers.name}
            onChange={(e) => onChange("name", e.target.value)}
            className="field"
            {...a11y("name")}
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor={id("company")} className="mb-2 block font-medium">
            {copy.fields.company} <span className="text-white/60">{copy.fields.optional}</span>
          </label>
          <input
            id={id("company")}
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={LIMITS.company}
            value={answers.company}
            onChange={(e) => onChange("company", e.target.value)}
            className="field"
            {...a11y("company")}
          />
          {err("company")}
        </div>
      </div>
      <div>
        <label htmlFor={id("email")} className="mb-2 block font-medium">
          {copy.fields.email} <span aria-hidden>*</span>
        </label>
        <input
          id={id("email")}
          name="email"
          type="email"
          inputMode="email"
          required
          autoComplete="email"
          maxLength={LIMITS.email}
          value={answers.email}
          onChange={(e) => onChange("email", e.target.value)}
          className="field"
          {...a11y("email")}
        />
        {err("email")}
      </div>
    </div>
  );
}
