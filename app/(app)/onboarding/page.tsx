import type { Metadata } from "next";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { getStudentProfile } from "@/lib/db/profile-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Onboarding",
  description: "Set up your education level, subjects, and learning preferences.",
};

export default async function OnboardingPage() {
  const { profile, mode, supabaseConfigured } = await getStudentProfile();

  return (
    <OnboardingFlow
      initialProfile={profile}
      mode={mode}
      supabaseConfigured={supabaseConfigured}
    />
  );
}
