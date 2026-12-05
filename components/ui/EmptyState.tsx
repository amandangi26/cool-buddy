import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-5 py-8 text-center">
      <div
        aria-hidden="true"
        className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-500 shadow-xs ring-1 ring-slate-200"
      >
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-[var(--ink-primary)]">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-[var(--ink-muted)]">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
