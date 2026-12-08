"use client";
import * as React from "react";
import Link from "next/link";
import { Loader2, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RequireAuth } from "@/components/booking/RequireAuth";
import { getRideHistory, isActiveStatus, RideSummary } from "@/lib/api/ride";
import { naira, dateTime, statusText } from "@/lib/format";

function statusColor(status: string): string {
  if (status === "completed") return "bg-green-50 text-green-700";
  if (status === "cancelled") return "bg-gray-100 text-gray-600";
  return "bg-mainBlue/10 text-mainBlue";
}

function MyRides() {
  const [rides, setRides] = React.useState<RideSummary[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const load = React.useCallback(() => {
    setError(null);
    getRideHistory(30)
      .then(setRides)
      .catch((e) => setError(e?.message ?? "Couldn't load your rides."));
  }, []);
  React.useEffect(load, [load]);

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8 md:py-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">My rides</h1>
        <Button asChild><Link href="/ride">Book a ride</Link></Button>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error} <button className="ml-2 font-semibold underline" onClick={load}>Try again</button>
        </div>
      )}
      {!rides && !error && (
        <div className="flex justify-center py-16 text-gray-500"><Loader2 className="h-6 w-6 animate-spin" aria-label="Loading" /></div>
      )}
      {rides && rides.length === 0 && (
        <div className="rounded-2xl bg-white p-8 text-center shadow-lg shadow-gray-100">
          <p className="font-semibold">No rides yet</p>
          <p className="mt-1 text-sm text-gray-500">Your trips will show here.</p>
        </div>
      )}
      {rides && rides.length > 0 && (
        <ul className="space-y-3">
          {rides.map((r) => (
            <li key={r.id}>
              <Link href={`/ride/${r.id}`} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-lg shadow-gray-100 hover:ring-1 hover:ring-mainBlue/30">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500">
                    <span>{dateTime(r.scheduledAt && isActiveStatus(r.status) ? r.scheduledAt : r.createdAt)}</span>
                    <span className={`rounded-full px-2 py-0.5 font-semibold ${statusColor(r.status)}`}>{statusText(r.status)}</span>
                  </div>
                  <p className="mt-1 truncate text-sm"><span className="text-gray-500">From</span> {r.pickupAddress}</p>
                  <p className="truncate text-sm"><span className="text-gray-500">To</span> {r.dropoffAddress}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{naira(r.fare)}</p>
                  {r.vehicleTitle && <p className="text-xs text-gray-500">{r.vehicleTitle}</p>}
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function RidesPage() {
  return (
    <RequireAuth>
      <MyRides />
    </RequireAuth>
  );
}
