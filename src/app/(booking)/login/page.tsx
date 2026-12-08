"use client";
import * as React from "react";
import { SignInCard } from "@/components/booking/SignInCard";

export default function LoginPage() {
  return (
    <React.Suspense fallback={null}>
      <SignInCard
        title="Sign in to Olakz"
        subtitle="Enter your email and we'll send you a code. New here? We'll set up your account."
      />
    </React.Suspense>
  );
}
