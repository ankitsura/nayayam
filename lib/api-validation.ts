import "server-only";

import { NextResponse } from "next/server";

export type ParsedJsonResult<T> =
  | { ok: true; data: T }
  | { ok: false; response: NextResponse };

export async function parseJsonBody<T = Record<string, unknown>>(
  request: Request
): Promise<ParsedJsonResult<T>> {
  try {
    const raw: unknown = await request.json();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return {
        ok: false,
        response: NextResponse.json(
          { error: "Request body must be a valid JSON object." },
          { status: 400 }
        ),
      };
    }
    return { ok: true, data: raw as T };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      ),
    };
  }
}

export function isMongoDuplicateKeyError(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: number }).code === 11000
  );
}
