"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Info, Sparkles } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { SubjectSelector } from "@/components/profile/SubjectSelector";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  EDUCATION_LEVEL_OPTIONS,
  LEARNING_PREFERENCE_OPTIONS,
  PREFERRED_LANGUAGES,
} from "@/lib/constants/learning";
import type {
  EducationLevel,
  LearningPreference,
  PersistenceMode,
  StudentProfile,
} from "@/types/profile";

interface OnboardingFlowProps {
  initialProfile: StudentProfile | null;
  mode: PersistenceMode;
  supabaseConfigured: boolean;
}

const STEPS = [
  { id: 1, label: "Basics & Level" },
  { id: 2, label: "Language & Style" },
  { id: 3, label: "Subjects & Save" },
] as const;

export function OnboardingFlow({ initialProfile, mode }: OnboardingFlowProps) {
  const router = useRouter();
  const baseId = useId();
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const hasNavigatedRef = useRef(false);

  const [step, setStep] = useState<number>(1);
  const [displayName, setDisplayName] = useState(initialProfile?.displayName ?? "");
  const [educationLevel, setEducationLevel] = useState<EducationLevel>(
    initialProfile?.educationLevel ?? "Secondary School",
  );
  const [grade, setGrade] = useState(initialProfile?.grade ?? "");
  const [preferredLanguage, setPreferredLanguage] = useState(
    initialProfile?.preferredLanguage ?? "English",
  );
  const [customLanguage, setCustomLanguage] = useState("");
  const [learningPreference, setLearningPreference] = useState<LearningPreference>(
    initialProfile?.learningPreference ?? "Step-by-Step",
  );
  const [subjects, setSubjects] = useState<string[]>(initialProfile?.subjects ?? []);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const isPresetLanguage = (PREFERRED_LANGUAGES as readonly string[]).includes(preferredLanguage);
  const selectLanguageValue = isPresetLanguage ? preferredLanguage : "Other";

  useEffect(() => {
    if (!isPresetLanguage && initialProfile?.preferredLanguage) {
      setCustomLanguage(initialProfile.preferredLanguage);
    }
  }, [initialProfile?.preferredLanguage, isPresetLanguage]);

  useEffect(() => {
    if (hasNavigatedRef.current) {
      stepHeadingRef.current?.focus();
    }
  }, [step]);

  const selectedLevelMeta =
    EDUCATION_LEVEL_OPTIONS.find((item) => item.value === educationLevel) ??
    EDUCATION_LEVEL_OPTIONS[1];

  const goToStep = (nextStep: number) => {
    hasNavigatedRef.current = true;
    setSubmitError(null);
    setStep(nextStep);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < 3) {
      goToStep(step + 1);
      return;
    }

    const resolvedLanguage =
      selectLanguageValue === "Other" ? customLanguage.trim() || "English" : selectLanguageValue;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: displayName.trim() || null,
          educationLevel,
          grade: grade.trim() || null,
          preferredLanguage: resolvedLanguage,
          subjects,
          learningPreference,
          onboardingCompleted: true,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setSubmitError(
          data?.error?.message || "Could not save your preferences. Please try again.",
        );
        setSubmitting(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setSubmitError("Network error while saving your preferences. Your inputs were kept.");
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="brand">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            Student Onboarding
          </Badge>
          <Badge tone="neutral">
            {mode === "supabase" ? "Account Sync" : "Guest Mode · Browser Cookie"}
          </Badge>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
          {initialProfile?.onboardingCompleted
            ? "Update your learning profile"
            : "Personalise your AI Study Buddy"}
        </h1>
        <p className="text-sm text-[var(--ink-muted)] sm:text-base">
          Tell us a little about how you learn so explanations, notes, and quizzes match your level.
          Optional fields can be skipped anytime.
        </p>
      </div>

      {mode === "guest" ? (
        <Alert tone="info" title="Guest Mode is active">
          Your preferences are saved locally in a secure HTTP-only cookie in this browser. No
          account or personal details are required.
        </Alert>
      ) : null}

      <nav aria-label="Onboarding progress">
        <ol className="grid grid-cols-3 gap-2">
          {STEPS.map((item) => {
            const isActive = step === item.id;
            const isDone = step > item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => goToStep(item.id)}
                  aria-current={isActive ? "step" : undefined}
                  className={`flex min-h-11 w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "border-[var(--brand-primary)] bg-[var(--surface-accent-soft)] text-[var(--brand-primary)]"
                      : isDone
                        ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                        : "border-slate-200 bg-white text-[var(--ink-muted)] hover:bg-[var(--surface-subtle)]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      isActive
                        ? "bg-[var(--brand-primary)] text-white"
                        : isDone
                          ? "bg-[var(--success-ink)] text-white"
                          : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5" /> : item.id}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {submitError ? (
        <Alert tone="error" role="alert" title="Unable to save preferences">
          {submitError}
        </Alert>
      ) : null}

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 ? (
            <div className="space-y-6">
              <div>
                <h2
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="text-xl font-bold text-[var(--ink-primary)] focus:outline-none"
                >
                  Step 1: Welcome &amp; Education Level
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  This sets the depth and vocabulary used across your learning tools.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={`${baseId}-displayName`}
                  className="block text-sm font-semibold text-[var(--ink-primary)]"
                >
                  What should we call you?{" "}
                  <span className="font-normal text-[var(--ink-muted)]">(Optional)</span>
                </label>
                <p id={`${baseId}-name-hint`} className="text-xs text-[var(--ink-muted)]">
                  Used only to greet you on your dashboard. Leave blank to stay anonymous.
                </p>
                <input
                  id={`${baseId}-displayName`}
                  name="displayName"
                  type="text"
                  maxLength={60}
                  autoComplete="nickname"
                  aria-describedby={`${baseId}-name-hint`}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="e.g., Aarav, Maya, or Study Explorer"
                  className="field-control min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-[var(--ink-primary)] placeholder:text-slate-400"
                />
              </div>

              <fieldset className="space-y-3">
                <legend className="text-sm font-semibold text-[var(--ink-primary)]">
                  Education Level{" "}
                  <span className="text-[var(--danger-ink)]" aria-hidden="true">
                    *
                  </span>
                </legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {EDUCATION_LEVEL_OPTIONS.map((option) => {
                    const checked = educationLevel === option.value;
                    const inputId = `${baseId}-level-${option.value}`;
                    return (
                      <label
                        key={option.value}
                        htmlFor={inputId}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                          checked
                            ? "border-[var(--brand-primary)] bg-[var(--surface-accent-soft)]"
                            : "border-slate-200 bg-white hover:bg-[var(--surface-subtle)]"
                        }`}
                      >
                        <input
                          id={inputId}
                          type="radio"
                          name="educationLevel"
                          value={option.value}
                          checked={checked}
                          onChange={() => setEducationLevel(option.value)}
                          className="mt-1 h-4 w-4 accent-[var(--brand-primary)]"
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-[var(--ink-primary)]">
                            {option.label}
                          </span>
                          <span className="mt-0.5 block text-xs text-[var(--ink-muted)]">
                            {option.description}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="space-y-2">
                <label
                  htmlFor={`${baseId}-grade`}
                  className="block text-sm font-semibold text-[var(--ink-primary)]"
                >
                  Class, Grade, or Stage{" "}
                  <span className="font-normal text-[var(--ink-muted)]">(Optional)</span>
                </label>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Suggested grades">
                  {selectedLevelMeta.gradeSuggestions.map((suggestion) => {
                    const active = grade === suggestion;
                    return (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => setGrade(active ? "" : suggestion)}
                        aria-pressed={active}
                        className={`min-h-10 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white"
                            : "border-slate-200 bg-slate-50 text-[var(--ink-secondary)] hover:bg-slate-100"
                        }`}
                      >
                        {suggestion}
                      </button>
                    );
                  })}
                </div>
                <input
                  id={`${baseId}-grade`}
                  name="grade"
                  type="text"
                  maxLength={40}
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  placeholder="Or type your own (e.g., Grade 10, B.Tech Year 2)"
                  className="field-control min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-[var(--ink-primary)] placeholder:text-slate-400"
                />
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-6">
              <div>
                <h2
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="text-xl font-bold text-[var(--ink-primary)] focus:outline-none"
                >
                  Step 2: Preferred Language &amp; Learning Style
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  Choose the language you are most comfortable studying in and how you prefer
                  concepts broken down.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={`${baseId}-language`}
                  className="block text-sm font-semibold text-[var(--ink-primary)]"
                >
                  Preferred Language
                </label>
                <select
                  id={`${baseId}-language`}
                  name="preferredLanguage"
                  value={selectLanguageValue}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="field-control min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-[var(--ink-primary)]"
                >
                  {PREFERRED_LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>

              {selectLanguageValue === "Other" ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor={`${baseId}-customLanguage`}
                    className="block text-sm font-semibold text-[var(--ink-primary)]"
                  >
                    Specify your preferred language
                  </label>
                  <input
                    id={`${baseId}-customLanguage`}
                    name="customLanguage"
                    type="text"
                    required
                    minLength={2}
                    maxLength={40}
                    value={customLanguage}
                    onChange={(e) => setCustomLanguage(e.target.value)}
                    placeholder="e.g., Japanese, Kannada, Arabic"
                    className="field-control min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-[var(--ink-primary)]"
                  />
                </div>
              ) : null}

              <fieldset className="space-y-3">
                <legend className="text-sm font-semibold text-[var(--ink-primary)]">
                  How do you learn best?
                </legend>
                <div className="space-y-2.5">
                  {LEARNING_PREFERENCE_OPTIONS.map((pref) => {
                    const checked = learningPreference === pref.value;
                    const inputId = `${baseId}-pref-${pref.value}`;
                    return (
                      <label
                        key={pref.value}
                        htmlFor={inputId}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                          checked
                            ? "border-[var(--brand-primary)] bg-[var(--surface-accent-soft)]"
                            : "border-slate-200 bg-white hover:bg-[var(--surface-subtle)]"
                        }`}
                      >
                        <input
                          id={inputId}
                          type="radio"
                          name="learningPreference"
                          value={pref.value}
                          checked={checked}
                          onChange={() => setLearningPreference(pref.value)}
                          className="mt-1 h-4 w-4 accent-[var(--brand-primary)]"
                        />
                        <span>
                          <span className="block text-sm font-semibold text-[var(--ink-primary)]">
                            {pref.label}
                          </span>
                          <span className="mt-0.5 block text-xs text-[var(--ink-muted)]">
                            {pref.description}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-6">
              <div>
                <h2
                  ref={stepHeadingRef}
                  tabIndex={-1}
                  className="text-xl font-bold text-[var(--ink-primary)] focus:outline-none"
                >
                  Step 3: Subjects &amp; Review
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  Pick the subjects you are focusing on (optional—you can add or edit them later).
                </p>
              </div>

              <SubjectSelector subjects={subjects} onChange={setSubjects} />

              <div className="rounded-xl border border-slate-200 bg-[var(--surface-subtle)] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  <Info aria-hidden="true" className="h-4 w-4" />
                  Profile Summary
                </div>
                <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[var(--ink-muted)]">Display Name</dt>
                    <dd className="font-semibold text-[var(--ink-primary)]">
                      {displayName.trim() || "Skipped (Anonymous)"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--ink-muted)]">Education Level</dt>
                    <dd className="font-semibold text-[var(--ink-primary)]">
                      {educationLevel}
                      {grade.trim() ? ` · ${grade.trim()}` : ""}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--ink-muted)]">Preferred Language</dt>
                    <dd className="font-semibold text-[var(--ink-primary)]">
                      {selectLanguageValue === "Other"
                        ? customLanguage.trim() || "English"
                        : selectLanguageValue}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--ink-muted)]">Learning Preference</dt>
                    <dd className="font-semibold text-[var(--ink-primary)]">{learningPreference}</dd>
                  </div>
                </dl>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
            <div className="flex items-center gap-2">
              {step > 1 ? (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => goToStep(step - 1)}
                  disabled={submitting}
                >
                  <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                  Back
                </Button>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {step < 3 ? (
                <Button type="submit" variant="primary" size="lg">
                  Continue
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
              ) : (
                <Button type="submit" variant="primary" size="lg" disabled={submitting}>
                  {submitting ? "Saving Preferences…" : "Save & Open Dashboard"}
                  <Check aria-hidden="true" className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
