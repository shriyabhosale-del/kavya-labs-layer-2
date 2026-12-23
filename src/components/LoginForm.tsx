"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { AlertTriangleIcon, GoogleIcon } from "./Icons";

interface LoginFormProps {
  callbackUrl: string;
  initialError?: string;
  isGoogleConfigured: boolean;
}

const NEXTAUTH_ERROR_MESSAGES: Record<string, string> = {
  CredentialsSignin: "Invalid email or password. Please check your credentials.",
  OAuthSignin: "Could not start Google sign-in. Verify your OAuth configuration.",
  OAuthCallback: "Google sign-in callback failed. Please try again.",
  OAuthAccountNotLinked:
    "This email is already registered with a different sign-in method.",
  AccessDenied: "Access was denied for this account.",
  Configuration:
    "Authentication provider is not fully configured on this server.",
};

export function LoginForm({
  callbackUrl,
  initialError,
  isGoogleConfigured,
}: LoginFormProps) {
  const router = useRouter();
  const safeCallbackUrl =
    callbackUrl.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(
    initialError
      ? NEXTAUTH_ERROR_MESSAGES[initialError] ??
          "Authentication failed. Please try again."
      : null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const result = await signIn("credentials", {
        email: trimmedEmail,
        password,
        redirect: false,
        callbackUrl: safeCallbackUrl,
      });

      if (!result || result.error) {
        setError(
          NEXTAUTH_ERROR_MESSAGES[result?.error ?? "CredentialsSignin"] ??
            "Invalid email or password."
        );
        setIsSubmitting(false);
        return;
      }

      router.push(result.url ?? safeCallbackUrl);
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (isGoogleLoading || isSubmitting) return;

    if (!isGoogleConfigured) {
      setError(
        "Google OAuth requires GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in your environment variables. Use Email & Password or the demo account below while local OAuth keys are unset."
      );
      return;
    }

    setError(null);
    setIsGoogleLoading(true);
    await signIn("google", { callbackUrl: safeCallbackUrl });
  };

  const fillDemoAccount = () => {
    setEmail("rohan@kavyalabs.dev");
    setPassword("DemoPass123!");
    setError(null);
  };

  return (
    <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      <div>
        <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
          Kavya Labs Workspace
        </span>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
          Sign in to your account
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Access your engineering team status, tasks, and async discussions.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
        >
          <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-6">
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={isGoogleLoading || isSubmitting}
          className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 shadow-2xs transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <GoogleIcon className="h-4 w-4" />
          {isGoogleLoading ? "Redirecting to Google..." : "Continue with Google"}
        </button>
        {!isGoogleConfigured && (
          <p className="mt-1.5 text-center text-[11px] text-slate-500">
            Google OAuth ready (set <code>GOOGLE_CLIENT_ID</code> &amp;{" "}
            <code>GOOGLE_CLIENT_SECRET</code> to enable live redirect)
          </p>
        )}
      </div>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          or sign in with email
        </span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <form onSubmit={handleCredentialsSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-medium text-slate-700"
          >
            Work Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="rohan@kavyalabs.dev"
            className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || isGoogleLoading}
          className="flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-slate-800">
              Demo Workspace Owner
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-slate-600">
              rohan@kavyalabs.dev · DemoPass123!
            </p>
          </div>
          <button
            type="button"
            onClick={fillDemoAccount}
            className="shrink-0 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Use Demo
          </button>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-slate-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-medium text-indigo-600 hover:text-indigo-700"
        >
          Create one
        </Link>
      </p>
    </div>
  );
}
