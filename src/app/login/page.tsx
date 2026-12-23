import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { LoginForm } from "@/components/LoginForm";
import { getAuthSession, isGoogleOAuthConfigured } from "@/lib/auth";

interface LoginPageProps {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}

async function LoginContent({ searchParams }: LoginPageProps) {
  const [session, resolvedParams] = await Promise.all([
    getAuthSession(),
    searchParams,
  ]);

  const rawCallback = resolvedParams.callbackUrl ?? "/dashboard";
  const safeCallback =
    rawCallback.startsWith("/") && !rawCallback.startsWith("//")
      ? rawCallback
      : "/dashboard";

  if (session?.user) {
    redirect(safeCallback);
  }

  return (
    <LoginForm
      callbackUrl={safeCallback}
      initialError={resolvedParams.error}
      isGoogleConfigured={isGoogleOAuthConfigured()}
    />
  );
}

export default function LoginPage(props: LoginPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
        <Suspense
          fallback={
            <div className="h-[460px] w-full max-w-md animate-pulse rounded-xl border border-slate-200 bg-white p-8" />
          }
        >
          <LoginContent searchParams={props.searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
