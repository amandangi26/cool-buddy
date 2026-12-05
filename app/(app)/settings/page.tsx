import type { Metadata } from "next";
import { SettingsClient } from "@/components/settings/SettingsClient";
import { getStudentProfile } from "@/lib/db/profile-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Settings",
  description: "Edit your learning profile, subjects, language, and privacy controls.",
};

export default async function SettingsPage() {
  const { profile, mode, supabaseConfigured } = await getStudentProfile();

  return (
    <SettingsClient
      initialProfile={profile}
      mode={mode}
      supabaseConfigured={supabaseConfigured}
    />
  );
}
