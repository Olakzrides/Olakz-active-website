"use client";
import * as React from "react";
import { SignInCard } from "@/components/booking/SignInCard";

/** Same email-code flow as sign-in: new emails are asked for name and phone. */
export default function SignupPage() {
  return (
    <React.Suspense fallback={null}>
      <SignInCard
        title="Create your Olakz account"
        subtitle="Enter your email to start. You can use the same account in the Olakz app."
      />
    </React.Suspense>
  );
}
