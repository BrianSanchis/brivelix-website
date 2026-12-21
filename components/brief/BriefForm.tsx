"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { briefCopy as copy, briefSteps } from "@/content/brief";
import { site } from "@/content/site";
import { briefToSections, firstName } from "@/lib/brief-labels";
import {
  emptyAnswers,
  firstInvalidStep,
  MIN_FILL_TIME_MS,
  normalizeAnswers,
  stepErrors,
  stepKeys,
  type Answers,
} from "@/lib/brief-rules";
import { restoreDraft, toggleChoice } from "@/lib/brief-draft";
import { CheckIcon } from "@/components/ui/Icons";
import { FieldInput } from "./FieldInput";
import { OptionGrid } from "./OptionGrid";

type Status = "idle" | "sending" | "success" | "error";

/** Demande un jeton anti-robot au serveur (null en cas d’échec réseau). */
async function fetchToken(): Promise<string | null> {
  try {
    const res = await fetch("/api/brief/token", { cache: "no-store" });
    if (!res.ok) return null;
    const body = (await res.json()) as { token?: unknown };
    return typeof body.token === "string" ? body.token : null;
  } catch {
    return null;
  }
}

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
  const [token, setToken] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const restored = useRef(false);
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;

  // Restaure les réponses après un rechargement, puis les sauvegarde à chaque changement.
  useEffect(() => {
    let draftToken: string | null = null;
    try {
      const draft = restoreDraft(sessionStorage.getItem(STORAGE_KEY));
      if (draft) {
        draftToken = draft.token;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- lecture unique d’un stockage externe au montage
        setToken(draft.token);
        setAnswers(draft.answers);
        setConsent(draft.consent);
        setStep(draft.step);
      }
      // Offre choisie sur l’accueil (/demarrer?type=…) : présélectionne le type de projet.
      const type = new URLSearchParams(window.location.search).get("type");
      const typeGroup = briefSteps.find((s) => s.choice?.name === "projectTypes")?.choice;
      if (type && typeGroup?.options.some((o) => o.id === type)) {
        setAnswers((a) =>
          Array.isArray(a.projectTypes) && a.projectTypes.length > 0
            ? a
            : { ...a, projectTypes: [type] },
        );
      }
    } catch {
      /* stockage indisponible ou corrompu : on repart de zéro */
    }
    restored.current = true;
    // Jeton anti-robot : demandé une seule fois, puis conservé dans le brouillon.
    if (!draftToken) void fetchToken().then((t) => t && setToken((cur) => cur ?? t));
  }, []);

  useEffect(() => {
    if (!restored.current || status === "success") return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, step, consent, token }));
    } catch {
      /* quota / navigation privée */
    }
  }, [answers, step, consent, token, status]);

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

  /**
   * Affiche les erreurs et place le focus sur le premier élément fautif.
   * Le message de l’élément est lu via aria-describedby à l’arrivée du focus :
   * pas de doublon dans la zone d’alerte, réservée aux erreurs d’envoi.
   */
  const showErrors = (errs: Record<string, string>, order: string[]) => {
    setErrors(errs);
    setMessage("");
    const first = order.find((k) => errs[k]);
    if (!first) return;
    requestAnimationFrame(() => {
      const el =
        document.getElementById(fid(first)) ??
        document.querySelector<HTMLElement>(`[data-field="${first}"] input:checked`) ??
        document.querySelector<HTMLElement>(`[data-field="${first}"] input`);
      el?.focus();
    });
  };

  const validateStep = (index: number): boolean => {
    const errs = stepErrors(index, answers);
    if (Object.keys(errs).length === 0) return true;
    showErrors(errs, stepKeys(briefSteps[index]));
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
    setValue(group.name, toggleChoice(group, answers[group.name] ?? [], id));
  };

  const submit = async () => {
    if (!consent) return showErrors({ [CONSENT]: copy.errors.consent }, [CONSENT]);
    const invalid = firstInvalidStep(answers);
    if (invalid !== -1) {
      // Ne devrait pas arriver (chaque étape est validée) : renvoie à la première étape fautive.
      goTo(invalid);
      return;
    }
    const data = normalizeAnswers(answers);
    setStatus("sending");
    setMessage("");
    const send = (t: string) =>
      fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: data, consent: true, website: honeypot, token: t }),
      });
    try {
      let res = token ? await send(token) : null;
      // Jeton absent ou expiré (onglet resté ouvert longtemps) : on en demande un
      // nouveau, on attend le délai minimal anti-robot, puis on renvoie une fois.
      if (!res || res.status === 409) {
        const fresh = await fetchToken();
        if (!fresh) throw new Error("token");
        setToken(fresh);
        await new Promise((r) => setTimeout(r, MIN_FILL_TIME_MS + 500));
        res = await send(fresh);
      }
      if (!res.ok) {
        setStatus("error");
        setMessage(res.status === 429 ? copy.errors.rateLimited : copy.errors.server);
        return;
      }
      setSentName(firstName(data));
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
          {copy.success.text(site.responseDelay)}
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
                idPrefix={uid}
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

          <div role="alert">
            {message && (
              <p className="mt-6 rounded-xl border border-rose-300/40 bg-rose-500/10 px-4 py-3 text-rose-100">
                {message}
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            {step > 0 ? (
              <button
                type="button"
                className="btn btn-glass glass"
                disabled={status === "sending"}
                onClick={() => goTo(step - 1)}
              >
                {copy.prev}
              </button>
            ) : (
              <span aria-hidden className="hidden sm:block" />
            )}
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
            aria-labelledby={`recap-${section.stepIndex}`}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 id={`recap-${section.stepIndex}`} className="font-mono text-lg font-bold">
                {section.title}
              </h3>
              <button
                type="button"
                onClick={() => onEdit(section.stepIndex)}
                className="text-lilac inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium underline-offset-4 hover:text-white hover:underline"
              >
                {copy.recap.edit}
                <span className="sr-only">{`\u00A0: ${section.title}`}</span>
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
        <div className="flex min-h-11 items-start gap-3">
          <input
            id={consentId}
            type="checkbox"
            checked={consent}
            required
            onChange={(e) => onConsent(e.target.checked)}
            aria-invalid={consentError ? true : undefined}
            aria-describedby={consentError ? `${consentId}-error` : undefined}
            className="mt-0.5 size-6 shrink-0 cursor-pointer accent-[#7C3AED]"
          />
          <label
            htmlFor={consentId}
            className="flex-1 cursor-pointer leading-relaxed text-white/90"
          >
            {copy.recap.consent} <span className="text-sm text-white/60">{copy.required}</span>
          </label>
        </div>
        <p className="mt-2 pl-9 text-sm">
          <Link
            href={copy.recap.privacyHref}
            className="text-lilac underline underline-offset-4 hover:text-white"
          >
            {copy.recap.privacy}
          </Link>
        </p>
        {consentError && (
          <p id={`${consentId}-error`} className="mt-2 pl-9 text-sm text-rose-200">
            {consentError}
          </p>
        )}
      </div>
    </>
  );
}
