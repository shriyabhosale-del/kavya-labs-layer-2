import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { SignOutButton } from "@/components/SignOutButton";
import { SessionVerifier } from "@/components/SessionVerifier";
import {
  CheckCircleIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@/components/Icons";
import { getAuthSession } from "@/lib/auth";

async function DashboardContent() {
  const session = await getAuthSession();

  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const { user } = session;
  const initials = (user.name ?? user.email ?? "U")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      {/* Authenticated Session Header */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          {user.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.image}
              alt={user.name ?? "User avatar"}
              referrerPolicy="no-referrer"
              className="h-12 w-12 rounded-full border border-slate-200 object-cover"
            />
          ) : (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
              {initials}
            </div>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold text-slate-900">
                Welcome, {user.name ?? "Team Member"}
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                <CheckCircleIcon className="h-3 w-3" />
                Authenticated
              </span>
            </div>
            <p className="mt-0.5 text-sm text-slate-600">{user.email}</p>
          </div>
        </div>

        <SignOutButton />
      </div>

      {/* Session Details Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Workspace Role
          </div>
          <div className="mt-1.5 text-base font-semibold text-slate-900">
            {user.role}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Stored in signed NextAuth JWT
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Auth Provider
          </div>
          <div className="mt-1.5 text-base font-semibold capitalize text-slate-900">
            {user.provider === "google" ? "Google OAuth" : "Email & Password"}
          </div>
          <div className="mt-1 text-xs text-slate-500">
            Protected by proxy &amp; server session
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Local Time Zone
          </div>
          <div className="mt-1.5 text-base font-semibold text-slate-900">
            {user.timezone}
          </div>
          <div className="mt-1 font-mono text-[11px] text-slate-500">
            ID: {user.id}
          </div>
        </div>
      </div>

      {/* Live API Check */}
      <SessionVerifier />

      {/* Layer 2 Scope Status */}
      <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <ShieldCheckIcon className="h-4 w-4" />
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-slate-900">
                Layer 2: Authentication &amp; Protected Access Active
              </h2>
              <span className="rounded-full border border-indigo-200 bg-white px-2.5 py-0.5 text-xs font-medium text-indigo-700">
                Week 2 Milestone
              </span>
            </div>
            <p className="text-sm leading-6 text-slate-700">
              Only authenticated users can view this route—unauthenticated
              requests to <code>/dashboard</code> are redirected to{" "}
              <code>/login</code> by <code>src/proxy.ts</code> and verified on
              the server via <code>getServerSession</code>.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1">
                <UsersIcon className="h-3.5 w-3.5 text-indigo-600" />
                Next in Layer 3: Admin Dashboard, Workspace Invites, Task Board
                &amp; Team Analytics
              </span>
              <Link
                href="/"
                className="font-medium text-indigo-700 hover:text-indigo-800"
              >
                View Public Landing Page &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-5xl space-y-4 px-4 py-10 sm:px-6 lg:px-8">
              <div className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white" />
                <div className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white" />
                <div className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white" />
              </div>
            </div>
          }
        >
          <DashboardContent />
        </Suspense>
      </main>
    </div>
  );
}
