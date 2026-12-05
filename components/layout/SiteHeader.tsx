"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/onboarding", label: "Onboarding" },
  { href: "/settings", label: "Settings" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const menuId = useId();
  const popoverRef = useRef<HTMLUListElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [supportsPopover, setSupportsPopover] = useState(true);

  useEffect(() => {
    const supported =
      typeof HTMLElement !== "undefined" && Object.hasOwn(HTMLElement.prototype, "popover");
    setSupportsPopover(supported);
  }, []);

  useEffect(() => {
    const el = popoverRef.current;
    if (!el) return;

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === "open");
    };

    el.addEventListener("toggle", handleToggle);
    return () => {
      el.removeEventListener("toggle", handleToggle);
    };
  }, []);

  useEffect(() => {
    const el = popoverRef.current as (HTMLUListElement & { hidePopover?: () => void }) | null;
    if (el && typeof el.hidePopover === "function") {
      try {
        if (el.matches(":popover-open")) {
          el.hidePopover();
        }
      } catch {
        // Ignore if browser lacks :popover-open selector
      }
    }
    setMenuOpen(false);
  }, [pathname]);

  const handleFallbackToggle = () => {
    if (!supportsPopover) {
      setMenuOpen((prev) => !prev);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 rounded-lg px-1.5 text-[var(--ink-primary)] no-underline hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-primary)] text-white shadow-xs"
          >
            <BookOpen className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight">AI Study Buddy</span>
            <span className="text-[11px] font-medium text-[var(--ink-muted)]">by Vasudev AI</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center">
          {/* Desktop inline navigation */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-lg px-3.5 py-2 text-sm transition-colors ${
                      isCurrent
                        ? "border-b-2 border-[var(--brand-primary)] bg-[var(--surface-accent-soft)] font-semibold text-[var(--brand-primary)]"
                        : "font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile popover / fallback navigation */}
          <div className="md:hidden">
            <button
              type="button"
              {...(supportsPopover
                ? { popoverTarget: menuId, popoverTargetAction: "toggle" as const }
                : {})}
              onClick={handleFallbackToggle}
              aria-controls={menuId}
              aria-expanded={menuOpen}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-white px-3 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
            >
              {menuOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
              <span>Menu</span>
            </button>

            <ul
              ref={popoverRef}
              id={menuId}
              {...(supportsPopover ? { popover: "auto" as const } : {})}
              hidden={!supportsPopover && !menuOpen}
              className="site-menu-popover space-y-1"
            >
              {NAV_ITEMS.map((item) => {
                const isCurrent = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => {
                        if (!supportsPopover) setMenuOpen(false);
                      }}
                      className={`flex min-h-11 items-center rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                        isCurrent
                          ? "border-l-4 border-[var(--brand-primary)] bg-[var(--surface-accent-soft)] font-semibold text-[var(--brand-primary)]"
                          : "font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
