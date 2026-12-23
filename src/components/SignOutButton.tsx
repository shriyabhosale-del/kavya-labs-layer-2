"use client";

import React, { useState } from "react";
import { signOut } from "next-auth/react";
import { LogOutIcon } from "./Icons";

export function SignOutButton() {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    await signOut({ callbackUrl: "/" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:opacity-60"
    >
      <LogOutIcon className="h-4 w-4" />
      {loading ? "Signing out..." : "Sign Out"}
    </button>
  );
}
