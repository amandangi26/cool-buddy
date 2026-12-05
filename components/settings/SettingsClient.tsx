"use client";

import { useRouter } from "next/navigation";
import { LogOut, Shield, Trash2, UserCog } from "lucide-react";
import { useId, useRef, useState } from "react";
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
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type {
  EducationLevel,
  LearningPreference,
  PersistenceMode,
  StudentProfile,
} from "@/types/profile";

interface SettingsClientProps {
  initialProfile: StudentProfile | null;
  mode: PersistenceMode;
  supabaseConfigured: boolean;
}

export function SettingsClient({
  initialProfile,
  mode,
  supabaseConfigured,
}: SettingsClientProps) {
  const router = useRouter();
  const baseId = useId();
  const deleteDialogRef = useRef<HTMLDialogElement>(null);

  const [displayName, setDisplayName] = useState(initialProfile?.displayName ?? "");
  const [educationLevel, setEducationLevel] = useState<EducationLevel>(
    initialProfile?.educationLevel ?? "Secondary School",
  );
  const [grade, setGrade] = useState(initialProfile?.grade ?? "");
  const initialLang = initialProfile?.preferredLanguage ?? "English";
  const isInitialPreset = (PREFERRED_LANGUAGES as readonly string[]).includes(initialLang);

  const [languageChoice, setLanguageChoice] = useState(
    isInitialPreset ? initialLang : "Other",
  );
  const [customLanguage, setCustomLanguage] = useState(isInitialPreset ? "" : initialLang);
  const [learningPreference, setLearningPreference] = useState<LearningPreference>(
    initialProfile?.learningPreference ?? "Step-by-Step",
  );
  const [subjects, setSubjects] = useState<string[]>(initialProfile?.subjects ?? []);

  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{
    tone: "success" | "error";
    text: string;
  } | null>(null);

  const [deleting, setDeleting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setSaveMessage(null);

    const resolvedLanguage =
      languageChoice === "Other" ? customLanguage.trim() || "English" : languageChoice;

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
        setSaveMessage({
          tone: "error",
          text: data?.error?.message || "Unable to save profile updates.",
        });
        setSaving(false);
        return;
      }

      setSaveMessage({
        tone: "success",
        text: "Your learning profile and preferences have been updated.",
      });
      setSaving(false);
      router.refresh();
    } catch {
      setSaveMessage({
        tone: "error",
        text: "Network error while saving settings. Your changes were preserved.",
      });
      setSaving(false);
    }
  };

  const openDeleteDialog = () => {
    deleteDialogRef.current?.showModal();
  };

  const closeDeleteDialog = () => {
    deleteDialogRef.current?.close();
  };

  const handleDeleteProfile = async () => {
    setDeleting(true);
    setSaveMessage(null);

    try {
      const response = await fetch("/api/profile", { method: "DELETE" });
      if (!response.ok) {
        const data = await response.json();
        setSaveMessage({
          tone: "error",
          text: data?.error?.message || "Could not delete your profile data.",
        });
        setDeleting(false);
        closeDeleteDialog();
        return;
      }

      setDisplayName("");
      setEducationLevel("Secondary School");
      setGrade("");
      setLanguageChoice("English");
      setCustomLanguage("");
      setLearningPreference("Step-by-Step");
      setSubjects([]);
      setDeleting(false);
      closeDeleteDialog();
      setSaveMessage({
        tone: "success",
        text: "Your saved profile data has been cleared.",
      });
      router.refresh();
    } catch {
      setSaveMessage({
        tone: "error",
        text: "Network error while deleting profile data.",
      });
      setDeleting(false);
      closeDeleteDialog();
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSigningOut(false);
    router.push("/");
    router.refresh();
  };

  const selectedLevelMeta =
    EDUCATION_LEVEL_OPTIONS.find((item) => item.value === educationLevel) ??
    EDUCATION_LEVEL_OPTIONS[1];

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="brand">
            <UserCog aria-hidden="true" className="h-3.5 w-3.5" />
            Settings &amp; Personalisation
          </Badge>
          <Badge tone={mode === "supabase" ? "success" : "neutral"}>
            {mode === "supabase" ? "Account Sync Enabled" : "Guest Mode · Browser Cookie"}
          </Badge>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
          Learning Preferences &amp; Privacy
        </h1>
        <p className="text-sm text-[var(--ink-muted)] sm:text-base">
          Adjust your profile, manage your subjects, review privacy details, or clear your data.
        </p>
      </div>

      {saveMessage ? (
        <Alert
          tone={saveMessage.tone}
          role={saveMessage.tone === "error" ? "alert" : "status"}
          title={saveMessage.tone === "success" ? "Updated" : "Action failed"}
        >
          {saveMessage.text}
        </Alert>
      ) : null}

      <Card>
        <form onSubmit={handleSave} className="space-y-6">
          <h2 className="text-lg font-bold text-[var(--ink-primary)]">Profile &amp; Preferences</h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor={`${baseId}-displayName`}
                className="block text-sm font-semibold text-[var(--ink-primary)]"
              >
                Display Name{" "}
                <span className="font-normal text-[var(--ink-muted)]">(Optional)</span>
              </label>
              <input
                id={`${baseId}-displayName`}
                name="displayName"
                type="text"
                maxLength={60}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g., Aarav or Learner"
                className="field-control min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-[var(--ink-primary)]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor={`${baseId}-educationLevel`}
                className="block text-sm font-semibold text-[var(--ink-primary)]"
              >
                Education Level
              </label>
              <select
                id={`${baseId}-educationLevel`}
                name="educationLevel"
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value as EducationLevel)}
                className="field-control min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-[var(--ink-primary)]"
              >
                {EDUCATION_LEVEL_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor={`${baseId}-grade`}
                className="block text-sm font-semibold text-[var(--ink-primary)]"
              >
                Class / Grade{" "}
                <span className="font-normal text-[var(--ink-muted)]">(Optional)</span>
              </label>
              <input
                id={`${baseId}-grade`}
                name="grade"
                type="text"
                maxLength={40}
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder={`e.g., ${selectedLevelMeta.gradeSuggestions[0]}`}
                className="field-control min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-[var(--ink-primary)]"
              />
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
                value={languageChoice}
                onChange={(e) => setLanguageChoice(e.target.value)}
                className="field-control min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-[var(--ink-primary)]"
              >
                {PREFERRED_LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {languageChoice === "Other" ? (
            <div className="space-y-1.5">
              <label
                htmlFor={`${baseId}-customLanguage`}
                className="block text-sm font-semibold text-[var(--ink-primary)]"
              >
                Custom Preferred Language
              </label>
              <input
                id={`${baseId}-customLanguage`}
                type="text"
                required
                minLength={2}
                maxLength={40}
                value={customLanguage}
                onChange={(e) => setCustomLanguage(e.target.value)}
                placeholder="Enter your preferred language"
                className="field-control min-h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-[var(--ink-primary)]"
              />
            </div>
          ) : null}

          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-[var(--ink-primary)]">
              Learning Preference
            </legend>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {LEARNING_PREFERENCE_OPTIONS.map((pref) => {
                const checked = learningPreference === pref.value;
                const inputId = `${baseId}-pref-${pref.value}`;
                return (
                  <label
                    key={pref.value}
                    htmlFor={inputId}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors ${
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

          <SubjectSelector
            subjects={subjects}
            onChange={setSubjects}
            label="Manage Subjects"
          />

          <div className="flex justify-end border-t border-slate-200 pt-4">
            <Button type="submit" variant="primary" size="lg" disabled={saving}>
              {saving ? "Saving Changes…" : "Save Preferences"}
            </Button>
          </div>
        </form>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="space-y-3">
          <div className="flex items-center gap-2">
            <Shield aria-hidden="true" className="h-5 w-5 text-[var(--brand-accent)]" />
            <h2 className="text-lg font-bold text-[var(--ink-primary)]">Privacy Information</h2>
          </div>
          <ul className="space-y-2 text-sm text-[var(--ink-secondary)]">
            <li>
              • Only your learning preferences (optional display name, education level, grade,
              language, learning style, and subjects) are stored.
            </li>
            <li>
              • In{" "}
              <strong className="text-[var(--ink-primary)]">
                {mode === "supabase" ? "Account Sync mode" : "Guest Mode"}
              </strong>
              , your profile is{" "}
              {mode === "supabase"
                ? "stored privately in Supabase PostgreSQL protected by Row Level Security."
                : "stored in an HTTP-only cookie in this browser—no server-side personal account is created."}
            </li>
            <li>
              • AI provider credentials always stay strictly server-side and are never exposed to
              the browser.
            </li>
          </ul>
          {!supabaseConfigured ? (
            <p className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-[var(--ink-muted)]">
              Cloud account persistence activates automatically when Supabase environment variables
              are configured.
            </p>
          ) : null}
        </Card>

        <Card className="flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-[var(--ink-primary)]">
              Account &amp; Data Controls
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              You are in full control of your saved learning profile. You can clear all saved
              preferences at any time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {mode === "supabase" ? (
              <Button
                type="button"
                variant="secondary"
                onClick={handleSignOut}
                disabled={signingOut}
              >
                <LogOut aria-hidden="true" className="h-4 w-4" />
                {signingOut ? "Signing Out…" : "Sign Out"}
              </Button>
            ) : null}

            <Button type="button" variant="danger" onClick={openDeleteDialog}>
              <Trash2 aria-hidden="true" className="h-4 w-4" />
              Delete My Data
            </Button>
          </div>
        </Card>
      </div>

      <dialog
        ref={deleteDialogRef}
        aria-labelledby={`${baseId}-delete-title`}
        className="app-dialog"
      >
        <div className="space-y-4">
          <h2 id={`${baseId}-delete-title`} className="text-lg font-bold text-[var(--ink-primary)]">
            Delete saved profile data?
          </h2>
          <p className="text-sm text-[var(--ink-secondary)]">
            This will remove your saved display name, education level, grade, language, learning
            preference, and subjects from {mode === "supabase" ? "your account" : "this browser"}.
            This action cannot be undone.
          </p>
          <div className="flex flex-wrap justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={closeDeleteDialog}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="danger"
              onClick={handleDeleteProfile}
              disabled={deleting}
            >
              {deleting ? "Deleting…" : "Confirm Delete"}
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
