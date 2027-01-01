import { NextResponse } from "next/server";
import {
  ensureEnvAdminIfConfigured,
  setAdminSessionCookie,
  verifyPassword,
  type AdminUserDoc,
} from "@/lib/auth";
import { parseJsonBody } from "@/lib/api-validation";
import { isValidEmail } from "@/lib/validation";
import { getDb } from "@/lib/mongodb";

export async function POST(request: Request) {
  const parsed = await parseJsonBody<{ email?: string; password?: string }>(
    request
  );
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
    await ensureEnvAdminIfConfigured();

    const email = body.email?.trim().toLowerCase() || "";
    const password = body.password || "";

    if (!isValidEmail(email) || !password || password.length > 128) {
      return NextResponse.json(
        { error: "Valid email and password are required." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const user = await db
      .collection<AdminUserDoc>("admin_users")
      .findOne({ email });

    if (!user || !verifyPassword(password, user.passwordHash, user.passwordSalt)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await setAdminSessionCookie(user);

    return NextResponse.json({
      ok: true,
      user: { email: user.email, name: user.name, role: user.role },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Authentication failed.",
      },
      { status: 500 }
    );
  }
}
