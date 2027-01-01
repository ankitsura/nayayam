import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  hashPassword,
  setAdminSessionCookie,
  type AdminUserDoc,
} from "@/lib/auth";
import { parseJsonBody } from "@/lib/api-validation";
import { isValidEmail } from "@/lib/validation";
import { getDb } from "@/lib/mongodb";

export async function POST(request: Request) {
  const parsed = await parseJsonBody<{
    name?: string;
    email?: string;
    password?: string;
  }>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
    const db = await getDb();
    const existingCount = await db
      .collection<AdminUserDoc>("admin_users")
      .countDocuments();
    if (existingCount > 0) {
      return NextResponse.json(
        { error: "An administrator account already exists. Please sign in." },
        { status: 403 }
      );
    }

    const name = body.name?.trim() || "Administrator";
    const email = body.email?.trim().toLowerCase() || "";
    const password = body.password || "";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Administrator name must be between 2 and 100 characters." },
        { status: 400 }
      );
    }
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (password.length < 8 || password.length > 128) {
      return NextResponse.json(
        { error: "Password must be between 8 and 128 characters long." },
        { status: 400 }
      );
    }

    const { hash, salt } = hashPassword(password);
    const now = new Date().toISOString();
    const user: AdminUserDoc = {
      _id: crypto.randomUUID(),
      email,
      name,
      passwordHash: hash,
      passwordSalt: salt,
      role: "admin",
      createdAt: now,
      updatedAt: now,
    };

    const users = db.collection<AdminUserDoc>("admin_users");
    await users.createIndex({ email: 1 }, { unique: true }).catch(() => {});
    await users.insertOne(user);
    await setAdminSessionCookie(user);

    return NextResponse.json({
      ok: true,
      user: { email: user.email, name: user.name, role: user.role },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to create initial administrator account.",
      },
      { status: 500 }
    );
  }
}
