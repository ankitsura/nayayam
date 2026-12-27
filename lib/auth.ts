import "server-only";

import crypto from "node:crypto";
import { cacheLife, io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/mongodb";

export const ADMIN_COOKIE_NAME = "nayayam_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface AdminUserDoc {
  _id: string;
  email: string;
  name: string;
  passwordHash: string;
  passwordSalt: string;
  role: "admin";
  createdAt: string;
  updatedAt: string;
}

export interface AdminSession {
  uid: string;
  email: string;
  name: string;
  role: "admin";
  exp: number;
}

export function hashPassword(
  password: string,
  salt = crypto.randomBytes(16).toString("hex")
): { hash: string; salt: string } {
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return { hash: derived, salt };
}

export function verifyPassword(
  password: string,
  hash: string,
  salt: string
): boolean {
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const stored = Buffer.from(hash, "hex");
    if (derived.length !== stored.length) return false;
    return crypto.timingSafeEqual(derived, stored);
  } catch {
    return false;
  }
}

async function getSessionSecret(): Promise<string> {
  "use cache";
  cacheLife("max");

  const envSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }

  const db = await getDb();
  const secrets = db.collection<{ _id: string; secret: string }>("app_secrets");
  const existing = await secrets.findOne({ _id: "admin_session_secret" });
  if (existing?.secret) {
    return existing.secret;
  }

  const generated = crypto.randomBytes(32).toString("hex");
  await secrets.updateOne(
    { _id: "admin_session_secret" },
    { $setOnInsert: { secret: generated } },
    { upsert: true }
  );
  const stored = await secrets.findOne({ _id: "admin_session_secret" });
  return stored?.secret ?? generated;
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(payloadB64)
    .digest("base64url");
}

export async function createSessionToken(
  user: Pick<AdminUserDoc, "_id" | "email" | "name" | "role">
): Promise<string> {
  const secret = await getSessionSecret();
  const payload: AdminSession = {
    uid: user._id,
    email: user.email,
    name: user.name,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = signPayload(payloadB64, secret);
  return `${payloadB64}.${signature}`;
}

export async function verifySessionToken(
  token: string
): Promise<AdminSession | null> {
  await io();
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const [payloadB64, providedSig] = parts;
    if (!payloadB64 || !providedSig) return null;

    const secret = await getSessionSecret();
    const expectedSig = signPayload(payloadB64, secret);

    const a = Buffer.from(providedSig, "utf8");
    const b = Buffer.from(expectedSig, "utf8");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return null;
    }

    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as AdminSession;

    if (!parsed?.uid || !parsed?.email || !parsed?.exp) return null;
    if (parsed.exp < Math.floor(Date.now() / 1000)) return null;

    return parsed;
  } catch {
    return null;
  }
}

export async function setAdminSessionCookie(
  user: Pick<AdminUserDoc, "_id" | "email" | "name" | "role">
): Promise<void> {
  const token = await createSessionToken(user);
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}

export async function getAdminSession(): Promise<AdminSession | null> {
  await io();
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function requireAdminSession(): Promise<AdminSession> {
  await io();
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }
  return session;
}

/**
 * Ensures env-configured admin credentials are synced when zero users exist.
 */
export async function ensureEnvAdminIfConfigured(): Promise<void> {
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envPassword = process.env.ADMIN_PASSWORD?.trim();
  if (!envEmail || !envPassword) return;

  const db = await getDb();
  const users = db.collection<AdminUserDoc>("admin_users");
  const count = await users.countDocuments();
  if (count > 0) return;

  const { hash, salt } = hashPassword(envPassword);
  const now = new Date().toISOString();
  await users.insertOne({
    _id: crypto.randomUUID(),
    email: envEmail,
    name: "Saksham Kaushik",
    passwordHash: hash,
    passwordSalt: salt,
    role: "admin",
    createdAt: now,
    updatedAt: now,
  });
}

export async function hasAnyAdminUser(): Promise<boolean> {
  await io();
  await ensureEnvAdminIfConfigured();
  const db = await getDb();
  const count = await db.collection<AdminUserDoc>("admin_users").countDocuments();
  return count > 0;
}
