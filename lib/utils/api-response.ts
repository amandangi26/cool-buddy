import { NextResponse } from "next/server";
import type { ApiErrorPayload } from "@/types/profile";

export function createRequestId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `req_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function apiError(
  status: number,
  code: string,
  message: string,
  details?: Record<string, string[]>,
  requestId: string = createRequestId(),
): NextResponse<ApiErrorPayload> {
  return NextResponse.json(
    {
      error: {
        code,
        message,
        requestId,
        ...(details ? { details } : {}),
      },
    },
    { status },
  );
}
