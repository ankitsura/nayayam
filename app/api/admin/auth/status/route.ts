import { NextResponse } from "next/server";
import { getAdminSession, hasAnyAdminUser } from "@/lib/auth";

export async function GET() {
  try {
    const [hasAdmin, session] = await Promise.all([
      hasAnyAdminUser(),
      getAdminSession(),
    ]);

    return NextResponse.json({
      hasAdmin,
      authenticated: Boolean(session),
      user: session
        ? { email: session.email, name: session.name, role: session.role }
        : null,
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to inspect auth status.",
      },
      { status: 500 }
    );
  }
}
