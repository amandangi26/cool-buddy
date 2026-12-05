import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { SettingsClient } from "@/components/settings/SettingsClient";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
    refresh: vi.fn(),
  }),
  usePathname: () => "/dashboard",
}));

describe("Phase 1 UI components", () => {
  it("renders empty states on Dashboard when user has not onboarded (no fabricated stats)", () => {
    render(
      <DashboardClient
        profile={null}
        mode="guest"
        onboarded={false}
        supabaseConfigured={false}
      />,
    );

    expect(screen.getByText(/Welcome back, Learner/i)).toBeInTheDocument();
    expect(screen.getByText(/Guest Mode · Saved in Browser/i)).toBeInTheDocument();
    expect(screen.getByText(/No learning profile saved yet/i)).toBeInTheDocument();
    expect(screen.getByText(/No active study sessions yet/i)).toBeInTheDocument();
    expect(screen.getByText(/Your study library is empty/i)).toBeInTheDocument();
    expect(screen.getByText(/No study tasks scheduled/i)).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  it("renders real profile summary and upcoming phase quick actions on Dashboard", () => {
    render(
      <DashboardClient
        profile={{
          id: "guest_123",
          displayName: "Aarav",
          educationLevel: "Higher Secondary",
          grade: "Grade 12",
          preferredLanguage: "English",
          subjects: ["Physics", "Mathematics"],
          learningPreference: "Exam-Focused",
          onboardingCompleted: true,
          createdAt: "2026-12-01T10:00:00.000Z",
          updatedAt: "2026-12-02T10:00:00.000Z",
        }}
        mode="guest"
        onboarded={true}
        supabaseConfigured={false}
      />,
    );

    expect(screen.getByText(/Welcome back, Aarav/i)).toBeInTheDocument();
    expect(screen.getByText("Higher Secondary")).toBeInTheDocument();
    expect(screen.getByText("Physics")).toBeInTheDocument();
    expect(screen.getByText("Complete")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Available in Phase 2/i })).toBeDisabled();
  });

  it("allows navigating through all 3 steps of OnboardingFlow", () => {
    render(
      <OnboardingFlow
        initialProfile={null}
        mode="guest"
        supabaseConfigured={false}
      />,
    );

    expect(screen.getByText(/Step 1: Welcome/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    expect(screen.getByText(/Step 2: Preferred Language/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Continue/i }));

    expect(screen.getByText(/Step 3: Subjects/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Save & Open Dashboard/i })).toBeInTheDocument();
  });

  it("renders SettingsClient with privacy info and delete confirmation trigger", () => {
    render(
      <SettingsClient
        initialProfile={{
          id: "guest_123",
          displayName: "Maya",
          educationLevel: "Undergraduate",
          grade: "1st Year",
          preferredLanguage: "English",
          subjects: ["Biology"],
          learningPreference: "Step-by-Step",
          onboardingCompleted: true,
          createdAt: "2026-12-01T10:00:00.000Z",
          updatedAt: "2026-12-01T10:00:00.000Z",
        }}
        mode="guest"
        supabaseConfigured={false}
      />,
    );

    expect(screen.getByDisplayValue("Maya")).toBeInTheDocument();
    expect(screen.getByText(/Privacy Information/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Delete My Data/i })).toBeInTheDocument();
  });
});
