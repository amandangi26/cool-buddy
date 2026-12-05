import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookMarked,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  GraduationCap,
  Layers,
  Lock,
  Settings,
  Sparkles,
} from "lucide-react";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { DASHBOARD_QUICK_ACTIONS } from "@/lib/constants/learning";
import type { PersistenceMode, StudentProfile } from "@/types/profile";

interface DashboardClientProps {
  profile: StudentProfile | null;
  mode: PersistenceMode;
  onboarded: boolean;
  supabaseConfigured: boolean;
}

const ACTION_ICONS: Record<string, typeof BrainCircuit> = {
  "explain-topic": BrainCircuit,
  "generate-notes": FileText,
  "create-quiz": ClipboardCheck,
  "create-flashcards": Layers,
  "plan-study": CalendarClock,
};

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function DashboardClient({
  profile,
  mode,
  onboarded,
}: DashboardClientProps) {
  const greetingName = profile?.displayName?.trim() || "Learner";

  const recentEvents = profile
    ? [
        {
          id: "profile-updated",
          title: "Learning preferences saved",
          detail: `${profile.educationLevel}${profile.grade ? ` · ${profile.grade}` : ""} · ${profile.learningPreference}`,
          date: formatShortDate(profile.updatedAt),
        },
        ...(profile.createdAt !== profile.updatedAt
          ? [
              {
                id: "profile-created",
                title: "Workspace initialised",
                detail: `Preferred language: ${profile.preferredLanguage}`,
                date: formatShortDate(profile.createdAt),
              },
            ]
          : []),
      ]
    : [];

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* 1. Welcome Section */}
      <section
        aria-labelledby="dashboard-welcome-heading"
        className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:flex-row sm:items-center"
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={mode === "supabase" ? "success" : "brand"}>
              {mode === "supabase"
                ? "Signed In · Cloud Sync"
                : "Guest Mode · Saved in Browser"}
            </Badge>
            <Badge tone={onboarded ? "success" : "warning"}>
              {onboarded ? "Profile Ready" : "Onboarding Incomplete"}
            </Badge>
          </div>
          <h1
            id="dashboard-welcome-heading"
            className="text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
          >
            Welcome back, {greetingName}
          </h1>
          <p className="text-sm text-[var(--ink-muted)] sm:text-base">
            Your personal study hub. Manage your learning preferences and track real activity as
            each module rolls out.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!onboarded ? (
            <Link
              href="/onboarding"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--brand-primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[var(--brand-primary-hover)]"
            >
              Complete Onboarding
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          ) : null}
          <Link
            href="/settings"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
          >
            <Settings aria-hidden="true" className="h-4 w-4" />
            Preferences
          </Link>
        </div>
      </section>

      {!onboarded ? (
        <Alert tone="warning" title="Complete your quick setup">
          You haven&apos;t saved your education level and subjects yet.{" "}
          <Link href="/onboarding" className="font-semibold underline">
            Start onboarding
          </Link>{" "}
          to personalise your workspace—it takes less than a minute.
        </Alert>
      ) : null}

      {/* 2. Learning Profile Summary + 8. Basic Progress Summary */}
      <section aria-label="Profile and progress overview" className="grid gap-6 lg:grid-cols-12">
        <Card className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <GraduationCap aria-hidden="true" className="h-5 w-5 text-[var(--brand-primary)]" />
              <h2 className="text-lg font-bold text-[var(--ink-primary)]">
                Learning Profile Summary
              </h2>
            </div>
            <Link
              href="/settings"
              className="text-sm font-semibold text-[var(--brand-primary)] hover:underline"
            >
              Edit Profile
            </Link>
          </div>

          {profile ? (
            <div className="space-y-4">
              <dl className="grid gap-3 rounded-xl bg-[var(--surface-subtle)] p-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">Education Level</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                    {profile.educationLevel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">Class / Grade</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                    {profile.grade || "Not specified"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">
                    Preferred Language
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                    {profile.preferredLanguage}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--ink-muted)]">Learning Style</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                    {profile.learningPreference}
                  </dd>
                </div>
              </dl>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  Subjects ({profile.subjects.length})
                </p>
                {profile.subjects.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {profile.subjects.map((subject) => (
                      <Badge key={subject} tone="brand">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                    No subjects selected yet.{" "}
                    <Link href="/settings" className="font-semibold text-[var(--brand-primary)] underline">
                      Add subjects in Settings
                    </Link>
                    .
                  </p>
                )}
              </div>
            </div>
          ) : (
            <EmptyState
              icon={<GraduationCap className="h-5 w-5" />}
              title="No learning profile saved yet"
              description="Complete onboarding to set your education level, language, and subjects."
              action={
                <Link
                  href="/onboarding"
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--brand-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--brand-primary-hover)]"
                >
                  Start Onboarding
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              }
            />
          )}
        </Card>

        {/* 8. Basic Progress Summary */}
        <Card className="flex flex-col justify-between space-y-4 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2">
              <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-[var(--brand-accent)]" />
              <h2 className="text-lg font-bold text-[var(--ink-primary)]">Progress Summary</h2>
            </div>
            <p className="mt-1 text-xs text-[var(--ink-muted)]">
              Displays only real recorded activity in your workspace.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <dt className="text-xs font-medium text-[var(--ink-muted)]">Profile Setup</dt>
              <dd className="mt-1 text-lg font-bold text-[var(--ink-primary)]">
                {onboarded ? "Complete" : "Pending"}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <dt className="text-xs font-medium text-[var(--ink-muted)]">Subjects</dt>
              <dd className="mt-1 text-lg font-bold text-[var(--ink-primary)]">
                {profile ? profile.subjects.length : 0}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <dt className="text-xs font-medium text-[var(--ink-muted)]">Saved Resources</dt>
              <dd className="mt-1 text-lg font-bold text-[var(--ink-primary)]">0</dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <dt className="text-xs font-medium text-[var(--ink-muted)]">Completed Tasks</dt>
              <dd className="mt-1 text-lg font-bold text-[var(--ink-primary)]">0</dd>
            </div>
          </dl>
        </Card>
      </section>

      {/* 3. Quick Action Cards */}
      <section aria-labelledby="quick-actions-heading" className="space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="quick-actions-heading" className="text-xl font-bold text-[var(--ink-primary)]">
              Quick Actions
            </h2>
            <p className="text-sm text-[var(--ink-muted)]">
              Study tools roll out phase-by-phase on top of your Phase 1 profile.
            </p>
          </div>
          <Badge tone="neutral">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
            Phase 1 Active · Modules 3–7 Upcoming
          </Badge>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DASHBOARD_QUICK_ACTIONS.map((action) => {
            const Icon = ACTION_ICONS[action.id] ?? Sparkles;
            return (
              <Card key={action.id} className="flex flex-col justify-between gap-4 bg-white/80">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <Badge tone="upcoming">
                      <Lock aria-hidden="true" className="h-3 w-3" />
                      {action.phaseLabel}
                    </Badge>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                    {action.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)]">{action.description}</p>
                </div>

                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-500"
                >
                  Available in Phase {action.phase}
                </button>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 4. Continue Learning & 5. Recent Activity */}
      <section aria-label="Learning activity" className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div className="flex items-center gap-2">
            <Clock aria-hidden="true" className="h-5 w-5 text-[var(--brand-primary)]" />
            <h2 className="text-lg font-bold text-[var(--ink-primary)]">Continue Learning</h2>
          </div>
          <EmptyState
            icon={<BrainCircuit className="h-5 w-5" />}
            title="No active study sessions yet"
            description="Once the AI Tutor (Phase 2) and Smart Notes (Phase 3) are enabled, your in-progress topics will appear here."
          />
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center gap-2">
            <Activity aria-hidden="true" className="h-5 w-5 text-[var(--brand-accent)]" />
            <h2 className="text-lg font-bold text-[var(--ink-primary)]">Recent Activity</h2>
          </div>

          {recentEvents.length > 0 ? (
            <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200">
              {recentEvents.map((event) => (
                <li key={event.id} className="flex items-start justify-between gap-4 p-3.5">
                  <div>
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">{event.title}</p>
                    <p className="text-xs text-[var(--ink-muted)]">{event.detail}</p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-[var(--ink-muted)]">
                    {event.date}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={<Activity className="h-5 w-5" />}
              title="No recorded activity yet"
              description="Complete onboarding or update your preferences to record your first study workspace milestone."
            />
          )}
        </Card>
      </section>

      {/* 6. Saved Resources & 7. Upcoming Study Tasks */}
      <section aria-label="Saved library and upcoming tasks" className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <BookMarked aria-hidden="true" className="h-5 w-5 text-[var(--brand-primary)]" />
              <h2 className="text-lg font-bold text-[var(--ink-primary)]">Saved Resources</h2>
            </div>
            <Badge tone="neutral">0 items</Badge>
          </div>
          <EmptyState
            icon={<BookMarked className="h-5 w-5" />}
            title="Your study library is empty"
            description="Saved explanations, revision notes, quizzes, and flashcard decks will appear here as those modules launch."
          />
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CalendarClock aria-hidden="true" className="h-5 w-5 text-[var(--brand-accent)]" />
              <h2 className="text-lg font-bold text-[var(--ink-primary)]">Upcoming Study Tasks</h2>
            </div>
            <Badge tone="neutral">0 tasks</Badge>
          </div>
          <EmptyState
            icon={<CalendarClock className="h-5 w-5" />}
            title="No study tasks scheduled"
            description="Task scheduling, daily/weekly study views, and the focus timer will be added in Phase 6."
          />
        </Card>
      </section>
    </div>
  );
}
