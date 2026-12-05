import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          <span className="font-semibold text-[var(--ink-primary)]">AI Study Buddy</span> by{" "}
          <span>Vasudev AI</span> — Phase 1: Student Onboarding &amp; Dashboard.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/dashboard" className="hover:text-[var(--ink-primary)] hover:underline">
            Dashboard
          </Link>
          <Link href="/onboarding" className="hover:text-[var(--ink-primary)] hover:underline">
            Onboarding
          </Link>
          <Link href="/settings" className="hover:text-[var(--ink-primary)] hover:underline">
            Settings &amp; Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
