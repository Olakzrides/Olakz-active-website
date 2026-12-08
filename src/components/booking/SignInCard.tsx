"use client";
import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { EmailCodeSignIn } from "@/components/booking/EmailCodeSignIn";
import { useAuth } from "@/lib/auth/AuthProvider";

/** Only allow going back to a page on this site after sign-in. */
function safeNext(next: string | null): string {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/ride";
}

/** Sign in or sign up (same flow): email, then a code. No password. */
export function SignInCard({ title, subtitle }: { title: string; subtitle: string }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));

  React.useEffect(() => {
    if (!loading && user) router.replace(next);
  }, [loading, user, router, next]);

  return (
    <div className="mx-auto w-full max-w-md px-4 py-12 md:py-16">
      <div className="rounded-2xl bg-white p-6 shadow-lg shadow-gray-100 md:p-8">
        <EmailCodeSignIn title={title} subtitle={subtitle} onSignedIn={() => router.replace(next)} />
      </div>
    </div>
  );
}
