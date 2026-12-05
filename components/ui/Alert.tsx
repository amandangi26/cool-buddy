import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import type { ReactNode } from "react";

type AlertTone = "info" | "success" | "error" | "warning";

interface AlertProps {
  tone?: AlertTone;
  title?: string;
  children: ReactNode;
  role?: "status" | "alert";
  className?: string;
}

const TONE_STYLES: Record<AlertTone, string> = {
  info: "border-indigo-200 bg-indigo-50 text-indigo-950",
  success: "border-emerald-200 bg-emerald-50 text-emerald-950",
  error: "border-red-200 bg-red-50 text-red-950",
  warning: "border-amber-200 bg-amber-50 text-amber-950",
};

export function Alert({
  tone = "info",
  title,
  children,
  role = tone === "error" ? "alert" : "status",
  className = "",
}: AlertProps) {
  const Icon = tone === "success" ? CheckCircle2 : tone === "info" ? Info : AlertCircle;

  return (
    <div
      role={role}
      className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${TONE_STYLES[tone]} ${className}`}
    >
      <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0 flex-1">
        {title ? <p className="font-semibold">{title}</p> : null}
        <div className={title ? "mt-0.5" : ""}>{children}</div>
      </div>
    </div>
  );
}
