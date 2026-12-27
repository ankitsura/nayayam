import { NextResponse } from "next/server";
import {
  getAdminSession,
  hashPassword,
  verifyPassword,
  type AdminUserDoc,
} from "@/lib/auth";
import { getDb } from "@/lib/mongodb";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      currentPassword?: string;
      newPassword?: string;
      name?: string;
    };

    const currentPassword = body.currentPassword || "";
    const newPassword = body.newPassword || "";
    const updatedName = body.name?.trim();

    if (newPassword && newPassword.length < 8) {
      return NextResponse.json(
        { error: "New password must be at least 8 characters long." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const users = db.collection<AdminUserDoc>("admin_users");
    const user = await users.findOne({ _id: session.uid });

    if (!user) {
      return NextResponse.json({ error: "Admin user not found." }, { status: 404 });
    }

    if (newPassword) {
      if (!verifyPassword(currentPassword, user.passwordHash, user.passwordSalt)) {
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 400 }
        );
      }
      const { hash, salt } = hashPassword(newPassword);
      await users.updateOne(
        { _id: user._id },
        {
          $set: {
            passwordHash: hash,
            passwordSalt: salt,
            ...(updatedName ? { name: updatedName } : {}),
            updatedAt: new Date().toISOString(),
          },
        }
      );
    } else if (updatedName) {
      await users.updateOne(
        { _id: user._id },
        {
          $set: {
            name: updatedName,
            updatedAt: new Date().toISOString(),
          },
        }
      );
    }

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
