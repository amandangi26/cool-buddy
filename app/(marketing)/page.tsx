import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { LEARNING_CYCLE_STEPS } from "@/lib/constants/learning";
import { getStudentProfile } from "@/lib/db/profile-store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let onboarded = false;
  let mode: "guest" | "supabase" = "guest";

  try {
    const profileState = await getStudentProfile();
    onboarded = profileState.onboarded;
    mode = profileState.mode;
  } catch {
    onboarded = false;
  }

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
      {/* Hero section */}
      <section className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="brand">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              Phase 1 Release · Personalised Workspace
            </Badge>
            <Badge tone="neutral">
              {mode === "supabase" ? "Account Sync Enabled" : "Guest Mode Ready"}
            </Badge>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
            Your personal AI learning companion, built around how you study.
          </h1>

          <p className="max-w-2xl text-base text-[var(--ink-secondary)] sm:text-lg">
            AI Study Buddy helps school, college, and self-directed learners move from passive
            reading to active understanding—adapting every explanation, note, and practice session
            to your level.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {onboarded ? (
              <>
                <Link
                  href="/dashboard"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--brand-primary)] px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-[var(--brand-primary-hover)]"
                >
                  Open My Dashboard
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/settings"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white px-5 py-3 text-base font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                >
                  Edit Preferences
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/onboarding"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--brand-primary)] px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-[var(--brand-primary-hover)]"
                >
                  Start Onboarding
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white px-5 py-3 text-base font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                >
                  Preview Dashboard
                </Link>
              </>
            )}
          </div>
        </div>

        <Card className="space-y-4 border-indigo-100 bg-gradient-to-br from-white to-indigo-50/50 lg:col-span-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--brand-primary)]">
            <Compass aria-hidden="true" className="h-4 w-4" />
            <span>What&apos;s ready in Phase 1</span>
          </div>
          <ul className="space-y-3 text-sm text-[var(--ink-secondary)]">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success-ink)]" />
              <span>
                <strong className="text-[var(--ink-primary)]">Quick Student Onboarding:</strong>{" "}
                Set your education level, class or grade, preferred language, learning style, and subjects.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success-ink)]" />
              <span>
                <strong className="text-[var(--ink-primary)]">Personalised Student Dashboard:</strong>{" "}
                Central workspace with your profile summary, real activity states, and upcoming study tools.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success-ink)]" />
              <span>
                <strong className="text-[var(--ink-primary)]">Settings &amp; Privacy Controls:</strong>{" "}
                Update preferences anytime or clear your saved data in one click.
              </span>
            </li>
          </ul>
          <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-[var(--ink-muted)]">
            <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent)]" />
            <span>
              No unnecessary personal details required. Try instantly in Guest Mode with preferences
              stored safely in an HTTP-only browser cookie.
            </span>
          </div>
        </Card>
      </section>

      {/* Core 6-step Learning Cycle */}
      <section aria-labelledby="learning-cycle-heading" className="space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="learning-cycle-heading" className="text-2xl font-bold text-[var(--ink-primary)]">
              Built around an active learning cycle
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              Delivered incrementally across phases so every module stays reliable and focused.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)]">
            <Layers aria-hidden="true" className="h-4 w-4" />
            <span>Phase 1 establishes your profile foundation</span>
          </div>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_CYCLE_STEPS.map((item) => (
            <li key={item.step}>
              <Card className="h-full">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-accent-soft)] text-xs font-bold text-[var(--brand-primary)]">
                    {item.step}
                  </span>
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">{item.title}</h3>
                </div>
                <p className="mt-2 text-sm text-[var(--ink-muted)]">{item.description}</p>
              </Card>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
