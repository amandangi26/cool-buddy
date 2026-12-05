"use client";

import { Check, Plus, X } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SUGGESTED_SUBJECTS } from "@/lib/constants/learning";

interface SubjectSelectorProps {
  subjects: string[];
  onChange: (nextSubjects: string[]) => void;
  label?: string;
  maxSubjects?: number;
}

export function SubjectSelector({
  subjects,
  onChange,
  label = "Select subjects",
  maxSubjects = 15,
}: SubjectSelectorProps) {
  const inputId = useId();
  const [customSubject, setCustomSubject] = useState("");
  const [error, setError] = useState<string | null>(null);

  const toggleSubject = (subject: string) => {
    setError(null);
    const exists = subjects.some((s) => s.toLowerCase() === subject.toLowerCase());
    if (exists) {
      onChange(subjects.filter((s) => s.toLowerCase() !== subject.toLowerCase()));
      return;
    }
    if (subjects.length >= maxSubjects) {
      setError(`You can select up to ${maxSubjects} subjects.`);
      return;
    }
    onChange([...subjects, subject]);
  };

  const handleAddCustom = () => {
    const trimmed = customSubject.trim();
    if (!trimmed) {
      setError("Enter a subject name before adding.");
      return;
    }
    if (trimmed.length > 48) {
      setError("Subject name must be 48 characters or fewer.");
      return;
    }
    if (subjects.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setError(`"${trimmed}" is already added.`);
      return;
    }
    if (subjects.length >= maxSubjects) {
      setError(`You can select up to ${maxSubjects} subjects.`);
      return;
    }
    setError(null);
    onChange([...subjects, trimmed]);
    setCustomSubject("");
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-[var(--ink-primary)]">
        {label} ({subjects.length}/{maxSubjects})
      </p>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Suggested subjects">
        {SUGGESTED_SUBJECTS.map((subject) => {
          const active = subjects.some((s) => s.toLowerCase() === subject.toLowerCase());
          return (
            <button
              key={subject}
              type="button"
              onClick={() => toggleSubject(subject)}
              aria-pressed={active}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white"
                  : "border-slate-200 bg-white text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)]"
              }`}
            >
              {active ? <Check aria-hidden="true" className="h-4 w-4" /> : null}
              <span>{subject}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-1.5 pt-1">
        <label htmlFor={inputId} className="block text-sm font-semibold text-[var(--ink-primary)]">
          Add another subject{" "}
          <span className="font-normal text-[var(--ink-muted)]">(Optional)</span>
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id={inputId}
            type="text"
            maxLength={48}
            value={customSubject}
            onChange={(e) => {
              setCustomSubject(e.target.value);
              setError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                e.preventDefault();
                handleAddCustom();
              }
            }}
            placeholder="e.g., Organic Chemistry, Linear Algebra"
            className="field-control min-h-12 flex-1 rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-[var(--ink-primary)] placeholder:text-slate-400"
          />
          <Button type="button" variant="secondary" onClick={handleAddCustom} className="shrink-0">
            <Plus aria-hidden="true" className="h-4 w-4" />
            Add Subject
          </Button>
        </div>
        {error ? (
          <p role="alert" className="text-xs font-medium text-[var(--danger-ink)]">
            {error}
          </p>
        ) : null}
      </div>

      {subjects.length > 0 ? (
        <div className="flex flex-wrap gap-2 pt-1" aria-label="Selected subjects">
          {subjects.map((subj) => (
            <span
              key={subj}
              className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-950"
            >
              {subj}
              <button
                type="button"
                onClick={() => toggleSubject(subj)}
                aria-label={`Remove ${subj}`}
                className="rounded-full p-0.5 hover:bg-indigo-200/70"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
