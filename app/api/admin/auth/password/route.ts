import { NextResponse } from "next/server";
import {
  getAdminSession,
  hashPassword,
  setAdminSessionCookie,
  verifyPassword,
  type AdminUserDoc,
} from "@/lib/auth";
import { parseJsonBody } from "@/lib/api-validation";
import { getDb } from "@/lib/mongodb";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = await parseJsonBody<{
    currentPassword?: string;
    newPassword?: string;
    name?: string;
  }>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
    const currentPassword = body.currentPassword || "";
    const newPassword = body.newPassword || "";
    const hasNameField = body.name !== undefined;
    const updatedName = body.name?.trim() || "";

    if (hasNameField && (updatedName.length < 2 || updatedName.length > 100)) {
      return NextResponse.json(
        { error: "Administrator name must be between 2 and 100 characters." },
        { status: 400 }
      );
    }

    if (newPassword && (newPassword.length < 8 || newPassword.length > 128)) {
      return NextResponse.json(
        { error: "New password must be between 8 and 128 characters long." },
        { status: 400 }
      );
    }

    if (!newPassword && !hasNameField) {
      return NextResponse.json(
        { error: "Please provide a name or new password update." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const users = db.collection<AdminUserDoc>("admin_users");
    const user = await users.findOne({ _id: session.uid });

    if (!user) {
      return NextResponse.json({ error: "Admin user not found." }, { status: 404 });
    }

    const nextName = hasNameField ? updatedName : user.name;
    const updateSet: Partial<AdminUserDoc> = {
      name: nextName,
      updatedAt: new Date().toISOString(),
    };

    if (newPassword) {
      if (
        !currentPassword ||
        currentPassword.length > 128 ||
        !verifyPassword(currentPassword, user.passwordHash, user.passwordSalt)
      ) {
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 400 }
        );
      }
      const { hash, salt } = hashPassword(newPassword);
      updateSet.passwordHash = hash;
      updateSet.passwordSalt = salt;
    }

    await users.updateOne({ _id: user._id }, { $set: updateSet });
    await setAdminSessionCookie({
      _id: user._id,
      email: user.email,
      name: nextName,
      role: user.role,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to update security settings.",
      },
      { status: 500 }
    );
  }
}
