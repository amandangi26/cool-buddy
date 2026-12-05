import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const cookieJar = new Map<string, string>();

vi.mock("next/headers", () => ({
  cookies: vi.fn(async () => ({
    get: (name: string) => {
      const value = cookieJar.get(name);
      return value !== undefined ? { name, value } : undefined;
    },
    getAll: () => Array.from(cookieJar.entries()).map(([name, value]) => ({ name, value })),
    set: (name: string, value: string) => {
      if (value === "") cookieJar.delete(name);
      else cookieJar.set(name, value);
    },
  })),
}));

import { GET as getHealth } from "@/app/api/health/route";
import { DELETE as deleteProfile, GET as getProfile, PATCH as patchProfile } from "@/app/api/profile/route";
import { GUEST_PROFILE_COOKIE } from "@/lib/db/profile-store";

describe("Phase 0 & Phase 1 API routes", () => {
  beforeEach(() => {
    cookieJar.clear();
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  });

  it("GET /api/health returns status ok without exposing secrets", async () => {
    const response = await getHealth();
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.status).toBe("ok");
    expect(body.phase).toBe(1);
    expect(body.persistenceMode).toBe("guest-cookie");
    expect(JSON.stringify(body)).not.toContain("GEMINI_API_KEY");
  });

  it("GET /api/profile returns null guest profile initially", async () => {
    const response = await getProfile();
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({
      profile: null,
      mode: "guest",
      onboarded: false,
      supabaseConfigured: false,
    });
  });

  it("PATCH /api/profile saves guest profile cookie and GET returns it", async () => {
    const request = new NextRequest("http://localhost:3000/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        displayName: "Maya",
        educationLevel: "Undergraduate",
        grade: "2nd Year",
        preferredLanguage: "English",
        subjects: ["Computer Science", "Mathematics"],
        learningPreference: "Example-Based",
        onboardingCompleted: true,
      }),
    });

    const patchRes = await patchProfile(request);
    expect(patchRes.status).toBe(200);
    const patchBody = await patchRes.json();
    expect(patchBody.onboarded).toBe(true);
    expect(patchBody.mode).toBe("guest");
    expect(patchBody.profile.displayName).toBe("Maya");
    expect(patchBody.profile.subjects).toEqual(["Computer Science", "Mathematics"]);

    const setCookie = patchRes.cookies.get(GUEST_PROFILE_COOKIE);
    expect(setCookie?.value).toBeTruthy();
    if (setCookie?.value) {
      cookieJar.set(GUEST_PROFILE_COOKIE, setCookie.value);
    }

    const getRes = await getProfile();
    const getBody = await getRes.json();
    expect(getBody.onboarded).toBe(true);
    expect(getBody.profile.educationLevel).toBe("Undergraduate");
  });

  it("PATCH /api/profile rejects invalid JSON and validation errors using standard error format", async () => {
    const badJsonReq = new NextRequest("http://localhost:3000/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: "{not-json",
    });
    const badJsonRes = await patchProfile(badJsonReq);
    expect(badJsonRes.status).toBe(400);
    const badJsonBody = await badJsonRes.json();
    expect(badJsonBody.error.code).toBe("INVALID_JSON");
    expect(typeof badJsonBody.error.requestId).toBe("string");

    const invalidPayloadReq = new NextRequest("http://localhost:3000/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        educationLevel: "InvalidLevel",
        preferredLanguage: "English",
        learningPreference: "Step-by-Step",
      }),
    });
    const invalidRes = await patchProfile(invalidPayloadReq);
    expect(invalidRes.status).toBe(400);
    const invalidBody = await invalidRes.json();
    expect(invalidBody.error.code).toBe("VALIDATION_ERROR");
  });

  it("PATCH /api/profile rejects oversized payloads", async () => {
    const oversizedReq = new NextRequest("http://localhost:3000/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        displayName: "x".repeat(20000),
        educationLevel: "Secondary School",
        preferredLanguage: "English",
        learningPreference: "Step-by-Step",
      }),
    });

    const res = await patchProfile(oversizedReq);
    expect(res.status).toBe(413);
    const body = await res.json();
    expect(body.error.code).toBe("PAYLOAD_TOO_LARGE");
  });

  it("DELETE /api/profile clears guest profile data", async () => {
    cookieJar.set(GUEST_PROFILE_COOKIE, "v1.test");
    const res = await deleteProfile();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.deleted).toBe(true);
    expect(res.cookies.get(GUEST_PROFILE_COOKIE)?.value).toBe("");
  });
});
