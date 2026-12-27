import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  hashPassword,
  hasAnyAdminUser,
  setAdminSessionCookie,
  type AdminUserDoc,
} from "@/lib/auth";
import { getDb } from "@/lib/mongodb";

export async function POST(request: Request) {
  try {
    const alreadyInitialized = await hasAnyAdminUser();
    if (alreadyInitialized) {
      return NextResponse.json(
        {
          error:
            "Administrator account already exists. Please sign in instead.",
        },
        { status: 403 }
      );
    }

    const body = (await request.json()) as {
      name?: string;
      email?: string;
      password?: string;
    };

    const name = body.name?.trim() || "Saksham Kaushik";
    const email = body.email?.trim().toLowerCase() || "";
    const password = body.password || "";

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters long." },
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

    const db = await getDb();
    await db.collection<AdminUserDoc>("admin_users").insertOne(user);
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
