"use client";

import React, { useState } from "react";
import { CheckCircleIcon } from "./Icons";

export function SessionVerifier() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle"
  );
  const [payload, setPayload] = useState<string | null>(null);

  const verifyApiSession = async () => {
    setStatus("loading");
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await res.json();
      setPayload(JSON.stringify(data, null, 2));
      setStatus(res.ok ? "ok" : "error");
    } catch {
      setPayload('{"error": "Failed to reach /api/auth/me"}');
      setStatus("error");
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Backend Session Verification
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Verify that protected API routes enforce your server-side NextAuth
            session.
          </p>
        </div>
        <button
          type="button"
          onClick={verifyApiSession}
          disabled={status === "loading"}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-800 disabled:opacity-60"
        >
          {status === "loading" ? "Checking..." : "Check /api/auth/me"}
        </button>
      </div>

      {payload && (
        <div className="mt-4">
          <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium">
            <CheckCircleIcon
              className={`h-3.5 w-3.5 ${
                status === "ok" ? "text-emerald-600" : "text-red-600"
              }`}
            />
            <span
              className={status === "ok" ? "text-emerald-700" : "text-red-700"}
            >
              {status === "ok"
                ? "200 OK — Authenticated session verified"
                : "Request failed"}
            </span>
          </div>
          <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs text-slate-800">
            {payload}
          </pre>
        </div>
      )}
    </div>
  );
}
