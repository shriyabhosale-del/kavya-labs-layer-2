import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { SignupForm } from "@/components/SignupForm";
import { getAuthSession, isGoogleOAuthConfigured } from "@/lib/auth";

async function SignupContent() {
  const session = await getAuthSession();
  if (session?.user) {
    redirect("/dashboard");
  }

  return <SignupForm isGoogleConfigured={isGoogleOAuthConfigured()} />;
}

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
        <Suspense
          fallback={
            <div className="h-[540px] w-full max-w-md animate-pulse rounded-xl border border-slate-200 bg-white p-8" />
          }
        >
          <SignupContent />
        </Suspense>
      </main>
    </div>
  );
}
