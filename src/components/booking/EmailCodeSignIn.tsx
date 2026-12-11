"use client";
import * as React from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoogleSignInButton } from "@/components/booking/GoogleSignInButton";
import { startEmailCode, type User } from "@/lib/api/auth";
import { useAuth } from "@/lib/auth/AuthProvider";

export const PHONE_RE = /^(\+?234|0)[789][01]\d{8}$/;

export const inputCls =
  "h-11 w-full rounded-lg border border-gray-200 px-3 outline-none focus:border-mainBlue focus:ring-2 focus:ring-mainBlue/20";

type Step = "email" | "details" | "code";

/**
 * Sign in or sign up without a password.
 * Email → (new customers only: name + phone) → 4-digit code from the email.
 * Works for app accounts too, so existing customers just use their email.
 */
export function EmailCodeSignIn({
  onSignedIn,
  title,
  subtitle,
  showGoogle = true,
}: {
  onSignedIn: (user: User) => void;
  title?: string;
  subtitle?: string;
  showGoogle?: boolean;
}) {
  const { signInWithCode, loginWithGoogle } = useAuth();
  const [step, setStep] = React.useState<Step>("email");
  const [email, setEmail] = React.useState("");
  const [details, setDetails] = React.useState({ firstName: "", lastName: "", phone: "" });
  const [isNew, setIsNew] = React.useState(false);
  const [code, setCode] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<string | null>(null);
  const uid = React.useId();

  const run = async (fn: () => Promise<void>, fallback: string) => {
    setError(null);
    setBusy(true);
    try {
      await fn();
    } catch (err: any) {
      setError(err?.message ?? fallback);
    } finally {
      setBusy(false);
    }
  };

  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      const res = await startEmailCode({ email });
      if (res.codeSent) {
        setIsNew(false);
        setNotice(`We sent a 4-digit code to ${res.email}.`);
        setStep("code");
      } else {
        setIsNew(true);
        setStep("details");
      }
    }, "Couldn't continue. Please try again.");
  };

  const submitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = details.phone.replace(/\s+/g, "");
    if (!PHONE_RE.test(phone)) {
      setError("Enter a Nigerian phone number, e.g. 08012345678 or +2348012345678.");
      return;
    }
    run(async () => {
      const res = await startEmailCode({ email, ...details, phone });
      setNotice(`We sent a 4-digit code to ${res.email}.`);
      setStep("code");
    }, "Couldn't create your account. Please try again.");
  };

  const submitCode = (e: React.FormEvent) => {
    e.preventDefault();
    run(async () => {
      const user = await signInWithCode(email, code);
      onSignedIn(user);
    }, "That code didn't work. Please try again.");
  };

  const resend = () =>
    run(async () => {
      await startEmailCode(isNew ? { email, ...details, phone: details.phone.replace(/\s+/g, "") } : { email });
      setCode("");
      setNotice("We sent you a new code.");
    }, "Couldn't send a new code. Please try again.");

  const google = (token: string) =>
    run(async () => {
      const user = await loginWithGoogle(token);
      onSignedIn(user);
    }, "Google sign-in failed. Please try again.");

  const restart = () => {
    setStep("email");
    setCode("");
    setError(null);
    setNotice(null);
  };

  const setDetail = (k: keyof typeof details) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setDetails((d) => ({ ...d, [k]: e.target.value }));

  const errorBox = error && (
    <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
  );

  return (
    <div>
      {step === "email" && (
        <>
          {title && <h2 className="text-xl font-bold">{title}</h2>}
          {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
          <form onSubmit={submitEmail} className="mt-4 space-y-4">
            <div>
              <label htmlFor={`${uid}-email`} className="mb-1 block text-sm font-semibold">Email</label>
              <input
                id={`${uid}-email`}
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputCls}
              />
            </div>
            {errorBox}
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Continue"}
            </Button>
          </form>
          {showGoogle && (
            <>
              <div className="my-5 flex items-center gap-3 text-xs text-gray-400">
                <span className="h-px flex-1 bg-gray-200" /> or <span className="h-px flex-1 bg-gray-200" />
              </div>
              <GoogleSignInButton onToken={google} onError={setError} />
            </>
          )}
        </>
      )}

      {step === "details" && (
        <>
          <h2 className="text-xl font-bold">Welcome to Olakz</h2>
          <p className="mt-1 text-sm text-gray-500">
            Tell us who you are. Your driver will use this number to reach you.
          </p>
          <form onSubmit={submitDetails} className="mt-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor={`${uid}-first`} className="mb-1 block text-sm font-semibold">First name</label>
                <input id={`${uid}-first`} required minLength={2} maxLength={50} autoComplete="given-name" value={details.firstName} onChange={setDetail("firstName")} className={inputCls} />
              </div>
              <div>
                <label htmlFor={`${uid}-last`} className="mb-1 block text-sm font-semibold">Last name</label>
                <input id={`${uid}-last`} required minLength={2} maxLength={50} autoComplete="family-name" value={details.lastName} onChange={setDetail("lastName")} className={inputCls} />
              </div>
            </div>
            <div>
              <label htmlFor={`${uid}-phone`} className="mb-1 block text-sm font-semibold">Phone number</label>
              <input id={`${uid}-phone`} type="tel" required autoComplete="tel" placeholder="08012345678" value={details.phone} onChange={setDetail("phone")} className={inputCls} />
            </div>
            {errorBox}
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send my code"}
            </Button>
          </form>
          <button type="button" onClick={restart} className="mt-4 text-sm text-gray-600 hover:underline">
            Use a different email ({email})
          </button>
        </>
      )}

      {step === "code" && (
        <>
          <h2 className="text-xl font-bold">Check your email</h2>
          {notice && <p className="mt-1 text-sm text-gray-500">{notice}</p>}
          <form onSubmit={submitCode} className="mt-4 space-y-4">
            <div>
              <label htmlFor={`${uid}-code`} className="mb-1 block text-sm font-semibold">4-digit code</label>
              <input
                id={`${uid}-code`}
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={4}
                required
                autoFocus
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                className={`${inputCls} text-center text-2xl tracking-[0.5em]`}
              />
            </div>
            {errorBox}
            <Button type="submit" className="w-full" disabled={busy || code.length !== 4}>
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Continue"}
            </Button>
          </form>
          <div className="mt-4 flex justify-between text-sm">
            <button type="button" onClick={restart} className="text-gray-600 hover:underline">Change email</button>
            <button type="button" onClick={resend} disabled={busy} className="font-semibold text-mainBlue hover:underline">
              Send a new code
            </button>
          </div>
        </>
      )}
    </div>
  );
}
