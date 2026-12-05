import type { Metadata } from "next";
import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { getStudentProfile } from "@/lib/db/profile-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your personalised student learning workspace and progress overview.",
};

export default async function DashboardPage() {
  const { profile, mode, onboarded, supabaseConfigured } = await getStudentProfile();

  return (
    <DashboardClient
      profile={profile}
      mode={mode}
      onboarded={onboarded}
      supabaseConfigured={supabaseConfigured}
    />
  );
}
