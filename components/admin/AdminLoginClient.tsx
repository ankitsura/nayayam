"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock, ArrowLeft, ShieldCheck } from "lucide-react";
import { isValidEmail } from "@/lib/validation";

interface AdminLoginClientProps {
  hasAdmin: boolean;
  logoUrl?: string | null;
  firmName?: string;
  tagline?: string;
  founderName?: string;
  contactEmail?: string;
}

export function AdminLoginClient({
  hasAdmin,
  logoUrl,
  firmName = "",
  tagline = "",
  founderName = "",
  contactEmail = "",
}: AdminLoginClientProps) {
  const router = useRouter();
  const [name, setName] = useState(founderName);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSetup = !hasAdmin;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!isValidEmail(email) || !password) {
      setError("Please enter a valid email address and password.");
      return;
    }

    if (isSetup) {
      if (name.trim().length < 2 || name.trim().length > 100) {
        setError("Administrator name must be between 2 and 100 characters.");
        return;
      }
      if (password.length < 8 || password.length > 128) {
        setError("Password must be between 8 and 128 characters long.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    setLoading(true);
    try {
      const endpoint = isSetup
        ? "/api/admin/auth/setup"
        : "/api/admin/auth/login";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isSetup ? { name, email, password } : { email, password }
        ),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Authentication failed.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while communicating with authentication server.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy flex flex-col justify-center px-6 py-16">
      <div className="mx-auto w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          {logoUrl && (
            <div className="relative mx-auto mb-4 h-16 w-14">
              <Image
                src={logoUrl}
                alt="NAYAYAM Monogram"
                fill
                sizes="56px"
                className="object-contain"
                priority
              />
            </div>
          )}
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
            {[firmName, tagline].filter(Boolean).join(" • ") ||
              "Chambers Administration"}
          </p>
          <h1 className="font-serif text-4xl text-ivory font-medium">
            {isSetup ? "Initial Admin Setup" : "Chambers Admin Console"}
          </h1>
          <p className="text-sm text-ivory/70">
            {isSetup
              ? "Create your primary administrator credentials to manage website content and Vercel Blob media."
              : "Sign in to manage pages, practice areas, insights and media assets."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-gold/35 bg-ivory text-charcoal p-7 sm:p-9 space-y-5 shadow-2xl"
        >
          <div className="flex items-center gap-2.5 border-b border-navy/10 pb-3 text-[11px] uppercase tracking-[0.2em] text-gold-accessible">
            {isSetup ? (
              <ShieldCheck className="h-4 w-4" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
            <span>{isSetup ? "First-Time Initialization" : "Secure Sign In"}</span>
          </div>

          {error && (
            <div
              role="alert"
              className="border border-red-800/30 bg-red-50 px-4 py-3 text-xs text-red-900"
            >
              {error}
            </div>
          )}

          {isSetup && (
            <div>
              <label
                htmlFor="admin-name"
                className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-1.5"
              >
                Administrator Name
              </label>
              <input
                id="admin-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-navy/20 bg-white px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email"
              className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-1.5"
            >
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={contactEmail || "admin@domain.in"}
              className="w-full border border-navy/20 bg-white px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete={isSetup ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSetup ? "Minimum 8 characters" : "Enter password"}
              className="w-full border border-navy/20 bg-white px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
            />
          </div>

          {isSetup && (
            <div>
              <label
                htmlFor="admin-confirm-password"
                className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-1.5"
              >
                Confirm Password
              </label>
              <input
                id="admin-confirm-password"
                type="password"
                required
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full border border-navy/20 bg-white px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-navy py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory hover:bg-navy-elevated transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading
              ? "Please wait..."
              : isSetup
                ? "Create Admin Account & Enter"
                : "Sign In to Dashboard"}
          </button>
        </form>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-ivory/70 hover:text-gold transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
