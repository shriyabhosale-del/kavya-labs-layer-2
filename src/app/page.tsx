import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { WorkspacePreview } from "@/components/WorkspacePreview";
import {
  ActivityIcon,
  AlertTriangleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  LayersIcon,
  MessageSquareIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@/components/Icons";

const FEATURES = [
  {
    title: "Team Status Dashboard",
    description:
      "See what your engineering team completed yesterday, what everyone is working on today, and which tasks need immediate attention.",
    icon: ActivityIcon,
  },
  {
    title: "Blocker Highlighting",
    description:
      "Blocked tasks are surfaced automatically with priority indicators so engineering managers can unblock developers before standup.",
    icon: AlertTriangleIcon,
  },
  {
    title: "Task Creation & Assignment",
    description:
      "Create structured engineering tasks with assignees, due dates, priorities (Low to Urgent), and four clear workflow statuses.",
    icon: CheckCircleIcon,
  },
  {
    title: "Async Task Discussions",
    description:
      "Keep architecture notes, PM clarifications, and review feedback in persistent comment threads attached directly to each task.",
    icon: MessageSquareIcon,
  },
  {
    title: "Workspace Isolation & Invites",
    description:
      "Create dedicated workspaces, invite engineering team members, and enforce strict workspace-level membership boundaries.",
    icon: UsersIcon,
  },
  {
    title: "Secure Access & Local Timestamps",
    description:
      "Built for teams spanning 2–3 time zones with consistent timestamp conversion and authenticated route protection.",
    icon: ShieldCheckIcon,
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    role: "Engineering Manager",
    title: "Morning status visibility",
    description:
      "Log in first thing in the morning to see completed work from yesterday, active tasks across the team, and any blocked items requiring follow-up.",
  },
  {
    step: "02",
    role: "Developers",
    title: "Check assignments & update status",
    description:
      "Developers view their assigned tasks, move work from To Do to In Progress or Blocked, and keep priorities and due dates accurate.",
  },
  {
    step: "03",
    role: "Developers & PMs",
    title: "Collaborate asynchronously",
    description:
      "Product managers clarify requirements and developers leave review notes directly inside task discussions—preserving context across time zones.",
  },
  {
    step: "04",
    role: "Whole Team",
    title: "Aligned end-of-day sync",
    description:
      "Close the loop with a single source of truth for team progress and recent activity, eliminating fragmented status chasing.",
  },
];

const DELIVERY_LEVELS = [
  {
    level: "Layer 1",
    title: "Landing Page",
    scope:
      "Hero, core engineering features, daily workflow preview, and footer.",
    status: "Completed",
    active: false,
  },
  {
    level: "Layer 2",
    title: "User Authentication",
    scope:
      "NextAuth session management, Google OAuth, signup/login, and protected routes.",
    status: "Live Now",
    active: true,
  },
  {
    level: "Layer 3",
    title: "Workspace & Admin Dashboard",
    scope:
      "User & workspace management, task assignment, async comments, and team analytics.",
    status: "Next Up",
    active: false,
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section with CTA and Interactive Board Preview */}
        <section
          id="hero"
          className="border-b border-slate-200 bg-white"
        >
          <div className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                <span>
                  Built for distributed software engineering teams (8–20 members)
                </span>
              </div>

              <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Keep your remote engineering team aligned across time zones.
              </h1>

              <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                Kavya Labs gives engineering managers, developers, and product
                managers one focused workspace for daily status visibility, clear
                task ownership, blocker tracking, and async task discussions.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/signup"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 sm:w-auto"
                >
                  Get Started
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <a
                  href="#workflow"
                  className="inline-flex w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 sm:w-auto"
                >
                  Learn more
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircleIcon className="h-3.5 w-3.5 text-emerald-600" />
                  Real-time status &amp; blocker visibility
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircleIcon className="h-3.5 w-3.5 text-emerald-600" />
                  Timezone-aware async discussions
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircleIcon className="h-3.5 w-3.5 text-emerald-600" />
                  Isolated team workspaces
                </span>
              </div>
            </div>

            <div className="mt-10 sm:mt-12">
              <WorkspacePreview />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                Core Capabilities
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Everything a distributed engineering team needs—nothing it
                doesn&apos;t.
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Designed around how 8–20 person engineering teams actually
                coordinate daily work without context-switching fatigue.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-2xs transition-colors hover:border-slate-300"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-100 bg-indigo-50 text-indigo-600">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Daily Workflow Section */}
        <section
          id="workflow"
          className="border-b border-slate-200 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                Daily Workflow
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                From morning check-in to end-of-day sync in one place.
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Built around the daily cadence of distributed software
                engineering teams working across multiple time zones.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-indigo-600">
                      {item.step}
                    </span>
                    <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {item.role}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Progressive Rollout Section */}
        <section
          id="roadmap"
          className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Progressive Delivery
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                  Three-stage MVP rollout
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Built incrementally in verifiable layers toward the full
                  investor-ready engineering collaboration platform.
                </p>
              </div>
              <Link
                href="/login"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 sm:w-auto"
              >
                Preview Access
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {DELIVERY_LEVELS.map((tier) => (
                <div
                  key={tier.level}
                  className={`rounded-xl border p-6 ${
                    tier.active
                      ? "border-indigo-200 bg-white shadow-xs"
                      : "border-slate-200 bg-white/70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-500">
                      {tier.level}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                        tier.active
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-slate-100 text-slate-600"
                      }`}
                    >
                      {tier.status}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    {tier.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {tier.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-slate-200 pb-8 md:flex-row md:items-center">
            <div className="max-w-sm">
              <Link
                href="/"
                className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-900"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <LayersIcon className="h-4 w-4" />
                </span>
                <span className="text-base">Kavya Labs</span>
              </Link>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Async status visibility, task ownership, and engineering
                discussions in one central workspace for distributed teams.
              </p>
            </div>

            <div className="flex flex-wrap gap-8 text-sm">
              <div className="space-y-2">
                <div className="font-semibold text-slate-900">Product</div>
                <ul className="space-y-1.5 text-slate-600">
                  <li>
                    <a href="#features" className="hover:text-slate-900">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#workflow" className="hover:text-slate-900">
                      Daily Workflow
                    </a>
                  </li>
                  <li>
                    <a href="#roadmap" className="hover:text-slate-900">
                      Rollout Plan
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900">Access</div>
                <ul className="space-y-1.5 text-slate-600">
                  <li>
                    <Link href="/login" className="hover:text-slate-900">
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link href="/signup" className="hover:text-slate-900">
                      Get Started
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>&copy; 2026 Kavya Labs. Built for distributed engineering teams.</p>
            <p>Layer 2 Release · NextAuth &amp; Google OAuth</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
