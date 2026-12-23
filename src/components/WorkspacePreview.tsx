"use client";

import React, { useState } from "react";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  MessageSquareIcon,
} from "./Icons";

type PreviewStatus = "All" | "Blocked" | "In Progress" | "Completed";

interface PreviewTask {
  id: string;
  title: string;
  assignee: string;
  initials: string;
  timezone: string;
  priority: "Urgent" | "High" | "Medium";
  status: "Blocked" | "In Progress" | "Completed" | "To Do";
  comments: number;
  latestNote: string;
}

const PREVIEW_TASKS: PreviewTask[] = [
  {
    id: "ENG-104",
    title: "Investigate production deployment issue",
    assignee: "Ananya Verma",
    initials: "AV",
    timezone: "IST (UTC+5:30)",
    priority: "Urgent",
    status: "Blocked",
    comments: 4,
    latestNote: "Waiting on database connection pool limits in staging.",
  },
  {
    id: "ENG-108",
    title: "Implement user authentication API",
    assignee: "Marcus Chen",
    initials: "MC",
    timezone: "EST (UTC-5)",
    priority: "High",
    status: "In Progress",
    comments: 3,
    latestNote: "Session validation middleware ready for review.",
  },
  {
    id: "ENG-112",
    title: "Refactor authentication middleware",
    assignee: "Elena Rostova",
    initials: "ER",
    timezone: "CET (UTC+1)",
    priority: "High",
    status: "Blocked",
    comments: 2,
    latestNote: "Needs updated workspace role check specification.",
  },
  {
    id: "ENG-115",
    title: "Design database schema for task assignments",
    assignee: "Dev Patel",
    initials: "DP",
    timezone: "IST (UTC+5:30)",
    priority: "Medium",
    status: "Completed",
    comments: 5,
    latestNote: "Schema approved by Engineering Manager.",
  },
];

const STATUS_BADGE_STYLES: Record<PreviewTask["status"], string> = {
  Blocked: "border-red-200 bg-red-50 text-red-700",
  "In Progress": "border-blue-200 bg-blue-50 text-blue-700",
  Completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
  "To Do": "border-slate-200 bg-slate-100 text-slate-700",
};

const PRIORITY_STYLES: Record<PreviewTask["priority"], string> = {
  Urgent: "text-red-700 bg-red-50 border-red-200",
  High: "text-amber-700 bg-amber-50 border-amber-200",
  Medium: "text-slate-600 bg-slate-100 border-slate-200",
};

export function WorkspacePreview() {
  const [filter, setFilter] = useState<PreviewStatus>("All");

  const visibleTasks =
    filter === "All"
      ? PREVIEW_TASKS
      : PREVIEW_TASKS.filter((task) => task.status === filter);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" />
          <span className="text-sm font-semibold text-slate-900">
            Kavya Labs — Engineering Team
          </span>
          <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-600">
            12 members · 3 time zones
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter workspace preview tasks"
          className="flex flex-wrap items-center gap-1.5"
        >
          {(["All", "Blocked", "In Progress", "Completed"] as const).map(
            (tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200"
                  }`}
                >
                  {tab}
                </button>
              );
            }
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 border-b border-slate-200 bg-white px-4 py-3.5 sm:grid-cols-4 sm:px-6">
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2">
          <div className="text-xs font-medium text-slate-500">Active Tasks</div>
          <div className="mt-0.5 text-lg font-semibold text-slate-900">24</div>
        </div>
        <div className="rounded-lg border border-red-200 bg-red-50/70 px-3 py-2">
          <div className="flex items-center gap-1 text-xs font-medium text-red-700">
            <AlertTriangleIcon className="h-3.5 w-3.5" />
            Blocked
          </div>
          <div className="mt-0.5 text-lg font-semibold text-red-700">3</div>
        </div>
        <div className="rounded-lg border border-blue-200 bg-blue-50/60 px-3 py-2">
          <div className="flex items-center gap-1 text-xs font-medium text-blue-700">
            <ClockIcon className="h-3.5 w-3.5" />
            In Progress
          </div>
          <div className="mt-0.5 text-lg font-semibold text-blue-700">11</div>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-3 py-2">
          <div className="flex items-center gap-1 text-xs font-medium text-emerald-700">
            <CheckCircleIcon className="h-3.5 w-3.5" />
            Completed
          </div>
          <div className="mt-0.5 text-lg font-semibold text-emerald-700">7</div>
        </div>
      </div>

      <div className="divide-y divide-slate-200">
        {visibleTasks.map((task) => (
          <div
            key={task.id}
            className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-slate-50/80 sm:flex-row sm:items-center sm:px-6"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-medium text-slate-400">
                  {task.id}
                </span>
                <span className="text-sm font-medium text-slate-900">
                  {task.title}
                </span>
                <span
                  className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium ${
                    STATUS_BADGE_STYLES[task.status]
                  }`}
                >
                  {task.status}
                </span>
              </div>
              <p className="truncate text-xs text-slate-500">
                Latest comment: &ldquo;{task.latestNote}&rdquo;
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span
                className={`rounded-md border px-2 py-0.5 text-xs font-medium ${
                  PRIORITY_STYLES[task.priority]
                }`}
              >
                {task.priority}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <MessageSquareIcon className="h-3.5 w-3.5" />
                {task.comments}
              </span>
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700">
                  {task.initials}
                </span>
                <div className="hidden text-right lg:block">
                  <div className="text-xs font-medium text-slate-800">
                    {task.assignee}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {task.timezone}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
