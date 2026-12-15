"use client";
import * as React from "react";
import { Check, Copy, Loader2, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BankTransfer, getBankTransfer } from "@/lib/api/ride";
import { naira } from "@/lib/format";

const POLL_MS = 5000;

function useCountdown(expiresAt: string): number {
  const end = React.useMemo(() => new Date(expiresAt).getTime(), [expiresAt]);
  const [left, setLeft] = React.useState(() => Math.max(0, end - Date.now()));
  React.useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, end - Date.now())), 1000);
    return () => clearInterval(t);
  }, [end]);
  return left;
}

function clock(ms: number): string {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s % 60)}` : `${m}:${pad(s % 60)}`;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = React.useState(false);
  return (
    <button
      type="button"
      aria-label={`Copy ${label}`}
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        }).catch(() => undefined);
      }}
      className="inline-flex items-center gap-1 rounded-md border border-gray-200 bg-white px-2 py-1 text-xs font-semibold text-mainBlue hover:bg-gray-50"
    >
      {done ? <><Check className="h-3.5 w-3.5" /> Copied</> : <><Copy className="h-3.5 w-3.5" /> Copy</>}
    </button>
  );
}

/**
 * Shows the one-time account and waits for the transfer.
 * Calls onPaid once the money is in the customer's wallet.
 */
export function BankTransferPanel({
  transfer,
  rideLabel,
  onPaid,
  onCancel,
  onRetry,
}: {
  transfer: BankTransfer;
  rideLabel: string;
  onPaid: () => void;
  onCancel: () => void;
  onRetry: () => void;
}) {
  const [status, setStatus] = React.useState<BankTransfer["status"]>(transfer.status);
  const [checking, setChecking] = React.useState(false);
  const left = useCountdown(transfer.expiresAt);
  const paidOnce = React.useRef(false);
  // Latest callback, so a new function from the parent doesn't restart polling
  const onPaidRef = React.useRef(onPaid);
  onPaidRef.current = onPaid;

  const check = React.useCallback(async () => {
    setChecking(true);
    try {
      const t = await getBankTransfer(transfer.id);
      setStatus(t.status);
      if (t.status === "paid" && !paidOnce.current) {
        paidOnce.current = true;
        onPaidRef.current();
      }
    } catch {
      // Network blip: keep waiting, the next check will try again
    } finally {
      setChecking(false);
    }
  }, [transfer.id]);

  React.useEffect(() => {
    if (status !== "pending") return;
    const t = setInterval(check, POLL_MS);
    return () => clearInterval(t);
  }, [status, check]);

  // The clock ran out: ask the server once whether anything arrived
  React.useEffect(() => {
    if (left === 0 && status === "pending") check();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left === 0]);

  if (status === "paid") {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm">
        <p className="flex items-center gap-2 font-semibold text-green-800">
          <Check className="h-4 w-4" /> Payment received
        </p>
        <p className="mt-1 text-green-800">Booking your ride…</p>
      </div>
    );
  }

  if (status === "expired") {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm">
        <p className="font-semibold">This account has expired</p>
        <p className="mt-1 text-gray-700">
          We didn't receive a transfer in time. If you did send money, check your Olakz wallet, or contact support if it isn't there.
        </p>
        <div className="mt-3 flex gap-2">
          <Button onClick={onRetry}>Get a new account</Button>
          <Button variant="outline" onClick={onCancel}>Pay another way</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-mainBlue/30 bg-mainBlue/5 p-4">
      <div className="flex items-center gap-2">
        <Landmark className="h-5 w-5 text-mainBlue" />
        <h3 className="font-bold">Pay by bank transfer</h3>
      </div>
      <p className="mt-1 text-sm text-gray-600">
        Transfer <span className="font-semibold text-gray-900">exactly {naira(transfer.amount)}</span> from your bank app for {rideLabel}.
      </p>

      <dl className="mt-3 divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white text-sm">
        <div className="flex items-center justify-between gap-3 px-3 py-2.5">
          <dt className="text-gray-500">Bank</dt>
          <dd className="text-right font-semibold">{transfer.bankName}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 px-3 py-2.5">
          <dt className="text-gray-500">Account number</dt>
          <dd className="flex items-center gap-2">
            <span className="font-mono text-base font-bold tracking-wider">{transfer.accountNumber}</span>
            <CopyButton text={transfer.accountNumber} label="account number" />
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3 px-3 py-2.5">
          <dt className="text-gray-500">Account name</dt>
          <dd className="text-right font-semibold">{transfer.accountName}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 px-3 py-2.5">
          <dt className="text-gray-500">Amount</dt>
          <dd className="flex items-center gap-2">
            <span className="font-bold">{naira(transfer.amount)}</span>
            <CopyButton text={String(transfer.amount)} label="amount" />
          </dd>
        </div>
      </dl>

      <p className="mt-3 flex items-center gap-2 text-sm text-gray-700" aria-live="polite">
        <Loader2 className="h-4 w-4 animate-spin text-mainBlue" />
        Waiting for your transfer. Keep this page open; it updates by itself.
      </p>
      <p className="mt-1 text-xs text-gray-500">This account expires in {clock(left)}. Use it for this payment only.</p>

      <div className="mt-3 flex flex-wrap gap-2">
        <Button onClick={check} disabled={checking}>
          {checking ? <Loader2 className="h-4 w-4 animate-spin" /> : "I've sent the money"}
        </Button>
        <Button variant="outline" onClick={onCancel}>Pay another way</Button>
      </div>
      <p className="mt-2 text-xs text-gray-500">
        If you already sent money, it will still reach your Olakz wallet. You can use it for any ride, on the website or in the app.
      </p>
    </div>
  );
}
