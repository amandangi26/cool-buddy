import { NextRequest, NextResponse } from "next/server";
import {
  clearGuestCookieOnResponse,
  deleteStudentProfile,
  getStudentProfile,
  setGuestCookieOnResponse,
  upsertStudentProfile,
} from "@/lib/db/profile-store";
import { apiError, createRequestId } from "@/lib/utils/api-response";
import { profileUpdateSchema } from "@/lib/validation/profile";

export const dynamic = "force-dynamic";

const MAX_PROFILE_BODY_BYTES = 16 * 1024;

export async function GET() {
  const requestId = createRequestId();

  try {
    const result = await getStudentProfile();
    return NextResponse.json(result, { status: 200 });
  } catch {
    return apiError(
      500,
      "PROFILE_FETCH_FAILED",
      "Unable to load your learning profile right now. Please try again.",
      undefined,
      requestId,
    );
  }
}

export async function PATCH(request: NextRequest) {
  const requestId = createRequestId();

  try {
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const contentLength = Number(contentLengthHeader);
      if (Number.isFinite(contentLength) && contentLength > MAX_PROFILE_BODY_BYTES) {
        return apiError(
          413,
          "PAYLOAD_TOO_LARGE",
          "Profile submission is too large. Please shorten your entries.",
          undefined,
          requestId,
        );
      }
    }

    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_PROFILE_BODY_BYTES) {
      return apiError(
        413,
        "PAYLOAD_TOO_LARGE",
        "Profile submission is too large. Please shorten your entries.",
        undefined,
        requestId,
      );
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(rawText);
    } catch {
      return apiError(
        400,
        "INVALID_JSON",
        "Request body must be valid JSON.",
        undefined,
        requestId,
      );
    }

    const validation = profileUpdateSchema.safeParse(parsedJson);
    if (!validation.success) {
      const flattened = validation.error.flatten();
      const firstFieldError = Object.values(flattened.fieldErrors).flat()[0];
      const message =
        firstFieldError ||
        flattened.formErrors[0] ||
        "Please check your profile details and try again.";

      return apiError(
        400,
        "VALIDATION_ERROR",
        message,
        flattened.fieldErrors as Record<string, string[]>,
        requestId,
      );
    }

    const result = await upsertStudentProfile(validation.data);
    const response = NextResponse.json(
      {
        profile: result.profile,
        mode: result.mode,
        onboarded: result.profile.onboardingCompleted,
        supabaseConfigured: result.supabaseConfigured,
      },
      { status: 200 },
    );

    if (result.mode === "guest") {
      setGuestCookieOnResponse(response, result.profile);
    }

    return response;
  } catch {
    return apiError(
      500,
      "PROFILE_SAVE_FAILED",
      "Unable to save your learning preferences right now. Please try again.",
      undefined,
      requestId,
    );
  }
}

export async function DELETE() {
  const requestId = createRequestId();

  try {
    const result = await deleteStudentProfile();
    const response = NextResponse.json(
      {
        deleted: true,
        mode: result.mode,
        supabaseConfigured: result.supabaseConfigured,
      },
      { status: 200 },
    );

    clearGuestCookieOnResponse(response);
    return response;
  } catch {
    return apiError(
      500,
      "PROFILE_DELETE_FAILED",
      "Unable to delete your profile data right now. Please try again.",
      undefined,
      requestId,
    );
  }
}
