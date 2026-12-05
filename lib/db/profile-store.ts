import crypto from "crypto";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { getGuestCookieSecret, isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { storedProfileSchema, type ProfileUpdateInput } from "@/lib/validation/profile";
import type { PersistenceMode, ProfileApiResponse, StudentProfile } from "@/types/profile";

export const GUEST_PROFILE_COOKIE = "asb_guest_profile";
const GUEST_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

interface SupabaseProfileRow {
  id: string;
  display_name: string | null;
  education_level: string;
  grade: string | null;
  preferred_language: string;
  subjects: unknown;
  learning_preference: string;
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
}

function signPayload(encoded: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(encoded).digest("base64url");
}

export function encodeGuestProfileCookie(profile: StudentProfile): string {
  const encoded = Buffer.from(JSON.stringify(profile), "utf8").toString("base64url");
  const secret = getGuestCookieSecret();
  if (!secret) {
    return `v1.${encoded}`;
  }
  const signature = signPayload(encoded, secret);
  return `s1.${encoded}.${signature}`;
}

export function decodeGuestProfileCookie(rawValue: string | undefined): StudentProfile | null {
  if (!rawValue) return null;

  try {
    let encoded: string;
    const secret = getGuestCookieSecret();

    if (rawValue.startsWith("s1.")) {
      const parts = rawValue.split(".");
      if (parts.length !== 3) return null;
      const [, payload, sig] = parts;
      if (secret) {
        const expectedSig = signPayload(payload, secret);
        const sigBuf = Buffer.from(sig);
        const expectedBuf = Buffer.from(expectedSig);
        if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
          return null;
        }
      }
      encoded = payload;
    } else if (rawValue.startsWith("v1.")) {
      encoded = rawValue.slice(3);
    } else {
      return null;
    }

    const json = Buffer.from(encoded, "base64url").toString("utf8");
    const parsed = JSON.parse(json) as unknown;
    const validated = storedProfileSchema.safeParse(parsed);
    return validated.success ? validated.data : null;
  } catch {
    return null;
  }
}

function mapSupabaseRowToProfile(row: SupabaseProfileRow): StudentProfile | null {
  const candidate = {
    id: row.id,
    displayName: row.display_name,
    educationLevel: row.education_level,
    grade: row.grade,
    preferredLanguage: row.preferred_language,
    subjects: Array.isArray(row.subjects) ? row.subjects : [],
    learningPreference: row.learning_preference,
    onboardingCompleted: row.onboarding_completed,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
  const parsed = storedProfileSchema.safeParse(candidate);
  return parsed.success ? parsed.data : null;
}

export function setGuestCookieOnResponse(response: NextResponse, profile: StudentProfile): void {
  response.cookies.set(GUEST_PROFILE_COOKIE, encodeGuestProfileCookie(profile), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: GUEST_COOKIE_MAX_AGE_SECONDS,
  });
}

export function clearGuestCookieOnResponse(response: NextResponse): void {
  response.cookies.set(GUEST_PROFILE_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function getStudentProfile(): Promise<ProfileApiResponse> {
  const supabaseConfigured = isSupabaseConfigured();

  if (supabaseConfigured) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data, error } = await supabase
          .from("profiles")
          .select(
            "id, display_name, education_level, grade, preferred_language, subjects, learning_preference, onboarding_completed, created_at, updated_at",
          )
          .eq("id", user.id)
          .maybeSingle<SupabaseProfileRow>();

        if (error) {
          throw new Error(`PROFILE_READ_FAILED: ${error.message}`);
        }

        const profile = data ? mapSupabaseRowToProfile(data) : null;
        return {
          profile,
          mode: "supabase",
          onboarded: Boolean(profile?.onboardingCompleted),
          supabaseConfigured: true,
        };
      }
    }
  }

  const cookieStore = await cookies();
  const guestRaw = cookieStore.get(GUEST_PROFILE_COOKIE)?.value;
  const guestProfile = decodeGuestProfileCookie(guestRaw);

  return {
    profile: guestProfile,
    mode: "guest",
    onboarded: Boolean(guestProfile?.onboardingCompleted),
    supabaseConfigured,
  };
}

export async function upsertStudentProfile(input: ProfileUpdateInput): Promise<{
  profile: StudentProfile;
  mode: PersistenceMode;
  supabaseConfigured: boolean;
}> {
  const supabaseConfigured = isSupabaseConfigured();

  if (supabaseConfigured) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const now = new Date().toISOString();
        const { data, error } = await supabase
          .from("profiles")
          .upsert(
            {
              id: user.id,
              display_name: input.displayName ?? null,
              education_level: input.educationLevel,
              grade: input.grade ?? null,
              preferred_language: input.preferredLanguage,
              subjects: input.subjects,
              learning_preference: input.learningPreference,
              onboarding_completed: input.onboardingCompleted ?? true,
              updated_at: now,
            },
            { onConflict: "id" },
          )
          .select(
            "id, display_name, education_level, grade, preferred_language, subjects, learning_preference, onboarding_completed, created_at, updated_at",
          )
          .single<SupabaseProfileRow>();

        if (error || !data) {
          throw new Error(`PROFILE_WRITE_FAILED: ${error?.message ?? "Unknown error"}`);
        }

        const mapped = mapSupabaseRowToProfile(data);
        if (!mapped) {
          throw new Error("PROFILE_VALIDATION_FAILED");
        }

        return {
          profile: mapped,
          mode: "supabase",
          supabaseConfigured: true,
        };
      }
    }
  }

  const cookieStore = await cookies();
  const existing = decodeGuestProfileCookie(cookieStore.get(GUEST_PROFILE_COOKIE)?.value);
  const now = new Date().toISOString();

  const profile: StudentProfile = {
    id: existing?.id ?? `guest_${crypto.randomUUID()}`,
    displayName: input.displayName ?? null,
    educationLevel: input.educationLevel,
    grade: input.grade ?? null,
    preferredLanguage: input.preferredLanguage,
    subjects: input.subjects,
    learningPreference: input.learningPreference,
    onboardingCompleted: input.onboardingCompleted ?? true,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };

  return {
    profile,
    mode: "guest",
    supabaseConfigured,
  };
}

export async function deleteStudentProfile(): Promise<{
  mode: PersistenceMode;
  supabaseConfigured: boolean;
}> {
  const supabaseConfigured = isSupabaseConfigured();

  if (supabaseConfigured) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { error } = await supabase.from("profiles").delete().eq("id", user.id);
        if (error) {
          throw new Error(`PROFILE_DELETE_FAILED: ${error.message}`);
        }
        return { mode: "supabase", supabaseConfigured: true };
      }
    }
  }

  return { mode: "guest", supabaseConfigured };
}
