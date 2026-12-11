"use client";
import * as React from "react";
import Link from "next/link";
import { ArrowRight, Banknote, CalendarClock, MapPinned, Loader2 } from "lucide-react";
import { PlaceInput } from "@/components/booking/PlaceInput";
import { RideIllustration } from "@/components/booking/RideIllustration";
import type { Place, RideSummary } from "@/lib/api/ride";
import { statusText } from "@/lib/format";

/**
 * First screen of /ride: where from, where to, then "Find a ride" opens the
 * full booking screen with prices. No account needed until Book.
 */
export function RideHero({
  pickup,
  dropoff,
  onPickup,
  onDropoff,
  onContinue,
  preparing,
  activeRide,
}: {
  pickup: Place | null;
  dropoff: Place | null;
  onPickup: (p: Place | null) => void;
  onDropoff: (p: Place | null) => void;
  onContinue: () => void;
  /** prices are loading in the background */
  preparing: boolean;
  activeRide: RideSummary | null;
}) {
  const ready = !!pickup && !!dropoff;

  return (
    <section className="relative overflow-hidden bg-[#F3F6FA] font-Nunito">
      {/* angled blue panel behind the text */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-br from-[#001B3B] via-[#04366F] to-mainBlue lg:[clip-path:polygon(0_0,60%_0,46%_100%,0_100%)]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 md:py-16 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-[1.05fr_1fr] lg:py-10">
        <div>
          {activeRide && (
            <Link
              href={`/ride/${activeRide.id}`}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm text-white backdrop-blur hover:bg-white/25"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#FFD60A]" />
              You have a ride in progress: {statusText(activeRide.status)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}

          <h1 className="text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
            Where are you <span className="text-[#FFD60A]">going today?</span>
          </h1>
          <p className="mt-4 max-w-lg text-base text-white/85 md:text-lg">
            Book an Olakz ride in a minute. See the price before you book, and track your driver all the way to you.
          </p>

          <div className="mt-8 max-w-xl rounded-2xl bg-white p-4 shadow-2xl shadow-black/20 md:p-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <PlaceInput
                label="Pickup"
                placeholder="Pickup location"
                value={pickup}
                onChange={onPickup}
                allowCurrentLocation
              />
              <PlaceInput
                label="Destination"
                placeholder="Where to?"
                value={dropoff}
                onChange={onDropoff}
                near={pickup}
                dotColor="#111827"
              />
            </div>
            <button
              type="button"
              onClick={onContinue}
              disabled={!ready}
              className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#001B3B] px-6 font-bold text-white transition hover:bg-[#04366F] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {ready && preparing ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Find a ride <ArrowRight className="h-4 w-4" />
            </button>
            {!ready && (
              <p className="mt-2 text-xs text-gray-500">Choose a pickup and a destination to see prices.</p>
            )}
          </div>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">
            <li className="flex items-center gap-2"><MapPinned className="h-4 w-4 text-[#FFD60A]" /> Live driver tracking</li>
            <li className="flex items-center gap-2"><Banknote className="h-4 w-4 text-[#FFD60A]" /> Cash, wallet or card</li>
            <li className="flex items-center gap-2"><CalendarClock className="h-4 w-4 text-[#FFD60A]" /> Ride now or schedule</li>
          </ul>
        </div>

        {/* Phones/tablets: drawing sits under the form on a light band, like the right half on PC */}
        <div className="-mx-4 -mb-12 bg-[#F3F6FA] px-4 pb-8 pt-6 md:-mb-16 lg:m-0 lg:bg-transparent lg:p-0">
          <RideIllustration className="mx-auto w-full max-w-md lg:max-w-xl" />
        </div>
      </div>
    </section>
  );
}
