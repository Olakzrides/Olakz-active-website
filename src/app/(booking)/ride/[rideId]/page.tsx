"use client";
import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Loader2, Phone, Star, CheckCircle2, XCircle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RequireAuth } from "@/components/booking/RequireAuth";
import { RideMap } from "@/components/booking/RideMap";
import { useRideLive } from "@/lib/ride/useRideLive";
import { cancelRide, rateDriver, tipDriver } from "@/lib/api/ride";
import { naira, dateTime, statusText } from "@/lib/format";

const CANCELLABLE = ["searching", "driver_assigned", "accepted", "arrived"];
const TIP_CHOICES = [200, 500, 1000];

function Trip({ rideId }: { rideId: string }) {
  const { ride, driverPos, error, noDrivers, refresh } = useRideLive(rideId);
  const [cancelling, setCancelling] = React.useState(false);
  const [confirmCancel, setConfirmCancel] = React.useState(false);
  const [actionError, setActionError] = React.useState<string | null>(null);

  const [stars, setStars] = React.useState(0);
  const [feedback, setFeedback] = React.useState("");
  const [tip, setTip] = React.useState<number | null>(null);
  const [rated, setRated] = React.useState(false);
  const [rating, setRating] = React.useState(false);

  if (!ride) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-gray-500">
        {error ? (
          <>
            <p>{error}</p>
            <Button variant="outline" onClick={refresh}>Try again</Button>
          </>
        ) : (
          <Loader2 className="h-6 w-6 animate-spin" aria-label="Loading" />
        )}
      </div>
    );
  }

  const status = ride.status;
  const searching = status === "searching";
  const done = status === "completed";
  const cancelled = status === "cancelled";
  const scheduled = !!ride.scheduledAt && searching && new Date(ride.scheduledAt).getTime() > Date.now() + 5 * 60 * 1000;
  const driverPoint = driverPos ?? ride.driver?.location ?? null;

  const doCancel = async () => {
    setActionError(null);
    setCancelling(true);
    try {
      await cancelRide(ride.id, "Cancelled by rider (web)");
      setConfirmCancel(false);
      await refresh();
    } catch (e: any) {
      setActionError(e?.message ?? "Couldn't cancel. Please try again.");
    } finally {
      setCancelling(false);
    }
  };

  const submitRating = async () => {
    if (!stars) return;
    setActionError(null);
    setRating(true);
    try {
      await rateDriver(ride.id, stars, feedback);
      if (tip) await tipDriver(ride.id, tip);
      setRated(true);
    } catch (e: any) {
      setActionError(e?.message ?? "Couldn't send your rating. Please try again.");
    } finally {
      setRating(false);
    }
  };

  const headline = scheduled
    ? `Scheduled for ${dateTime(ride.scheduledAt)}`
    : noDrivers && searching
      ? "No drivers nearby right now"
      : statusText(status);

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 md:py-10 lg:grid-cols-[420px_1fr]">
      <div className="space-y-4">
        <section className="rounded-2xl bg-white p-5 shadow-lg shadow-gray-100" aria-live="polite">
          <div className="flex items-center gap-3">
            {done ? (
              <CheckCircle2 className="h-7 w-7 text-green-600" />
            ) : cancelled ? (
              <XCircle className="h-7 w-7 text-red-500" />
            ) : searching && !scheduled ? (
              <Search className="h-7 w-7 animate-pulse text-mainBlue" />
            ) : (
              <span className="h-3 w-3 rounded-full bg-green-500" />
            )}
            <div>
              <h1 className="text-xl font-bold">{headline}</h1>
              {searching && !scheduled && !noDrivers && <p className="text-sm text-gray-500">Hang on, we&apos;re asking drivers near you.</p>}
              {status === "arrived" && <p className="text-sm text-gray-500">Your driver is waiting at the pickup point.</p>}
            </div>
          </div>

          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex gap-2"><dt className="w-20 shrink-0 text-gray-500">From</dt><dd>{ride.pickup?.address}</dd></div>
            <div className="flex gap-2"><dt className="w-20 shrink-0 text-gray-500">To</dt><dd>{ride.dropoff?.address}</dd></div>
            <div className="flex gap-2">
              <dt className="w-20 shrink-0 text-gray-500">{done ? "Fare" : "Price"}</dt>
              <dd className="font-semibold">
                {naira(done && ride.finalFare ? Number(ride.finalFare) : ride.fare)}
                {ride.vehicleTitle ? ` · ${ride.vehicleTitle}` : ""}
                {ride.paymentMethod ? ` · ${ride.paymentMethod}` : ""}
              </dd>
            </div>
          </dl>
        </section>

        {ride.driver && !cancelled && (
          <section className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-lg shadow-gray-100">
            {ride.driver.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={ride.driver.photo} alt="" className="h-14 w-14 rounded-full object-cover" />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-mainBlue/10 text-xl font-bold text-mainBlue">
                {ride.driver.name.charAt(0)}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="font-bold">{ride.driver.name}</p>
              <p className="flex items-center gap-1 text-sm text-gray-500">
                <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" /> {ride.driver.rating.toFixed(1)}
              </p>
              {ride.driver.vehicle && (
                <p className="truncate text-sm">
                  {[ride.driver.vehicle.color, ride.driver.vehicle.manufacturer, ride.driver.vehicle.model].filter(Boolean).join(" ")}
                  {ride.driver.vehicle.plateNumber && <span className="ml-2 rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs">{ride.driver.vehicle.plateNumber}</span>}
                </p>
              )}
            </div>
            {ride.driver.phone && !done && (
              <a href={`tel:${ride.driver.phone}`} aria-label="Call your driver" className="flex h-11 w-11 items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700">
                <Phone className="h-5 w-5" />
              </a>
            )}
          </section>
        )}

        {CANCELLABLE.includes(status) && (
          <section className="rounded-2xl bg-white p-5 shadow-lg shadow-gray-100">
            {confirmCancel ? (
              <div className="space-y-3">
                <p className="text-sm">Cancel this ride?{status !== "searching" && " A cancellation fee may apply once a driver is on the way."}</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" onClick={() => setConfirmCancel(false)} disabled={cancelling}>Keep ride</Button>
                  <Button variant="destructive" onClick={doCancel} disabled={cancelling}>
                    {cancelling ? <Loader2 className="h-4 w-4 animate-spin" /> : "Yes, cancel"}
                  </Button>
                </div>
              </div>
            ) : (
              <Button variant="outline" className="w-full" onClick={() => setConfirmCancel(true)}>Cancel ride</Button>
            )}
          </section>
        )}

        {done && (
          <section className="rounded-2xl bg-white p-5 shadow-lg shadow-gray-100">
            {rated ? (
              <p className="font-semibold text-green-700">Thanks for your feedback!</p>
            ) : (
              <div className="space-y-4">
                <h2 className="font-bold">How was your ride?</h2>
                <div className="flex gap-1" role="radiogroup" aria-label="Rating">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button key={n} type="button" role="radio" aria-checked={stars === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setStars(n)}>
                      <Star className={`h-8 w-8 ${n <= stars ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                    </button>
                  ))}
                </div>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  maxLength={500}
                  rows={2}
                  placeholder="Anything to add? (optional)"
                  aria-label="Feedback"
                  className="w-full rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-mainBlue"
                />
                <div>
                  <p className="mb-2 text-sm font-semibold">Add a tip <span className="font-normal text-gray-400">(optional)</span></p>
                  <div className="flex gap-2">
                    {TIP_CHOICES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={tip === t}
                        onClick={() => setTip(tip === t ? null : t)}
                        className={`h-9 flex-1 rounded-lg border text-sm font-semibold ${tip === t ? "border-mainBlue bg-mainBlue/5 text-mainBlue" : "border-gray-200"}`}
                      >
                        {naira(t)}
                      </button>
                    ))}
                  </div>
                </div>
                <Button className="w-full" onClick={submitRating} disabled={!stars || rating}>
                  {rating ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send"}
                </Button>
              </div>
            )}
          </section>
        )}

        {actionError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{actionError}</p>}

        {(done || cancelled || (noDrivers && searching)) && (
          <Button asChild className="w-full"><Link href="/ride">Book another ride</Link></Button>
        )}
        <p className="text-center text-sm">
          <Link href="/rides" className="font-semibold text-mainBlue hover:underline">See my rides</Link>
        </p>
      </div>

      <RideMap
        pickup={ride.pickup}
        dropoff={ride.dropoff}
        driver={cancelled || done ? null : driverPoint}
        className="order-first h-64 overflow-hidden rounded-2xl lg:order-none lg:sticky lg:top-6 lg:h-[calc(100vh-8rem)]"
      />
    </div>
  );
}

export default function TripPage() {
  const params = useParams<{ rideId: string }>();
  return (
    <RequireAuth>
      <Trip rideId={params.rideId} />
    </RequireAuth>
  );
}
