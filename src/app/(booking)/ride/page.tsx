"use client";
import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Banknote, CreditCard, Loader2, Wallet, Clock, ArrowRight, Car, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmailCodeSignIn, PHONE_RE, inputCls } from "@/components/booking/EmailCodeSignIn";
import { useAuth } from "@/lib/auth/AuthProvider";
import { PlaceInput } from "@/components/booking/PlaceInput";
import { RideMap } from "@/components/booking/RideMap";
import { RideHero } from "@/components/booking/RideHero";
import { BankTransferPanel } from "@/components/booking/BankTransferPanel";
import {
  Place,
  RideOption,
  PaymentChoice,
  SavedCard,
  createRideCart,
  getGuestQuote,
  setDropoff,
  requestRide,
  cancelRide,
  getWalletBalance,
  getSavedCards,
  getRideHistory,
  isActiveStatus,
  RideSummary,
  BankTransfer,
  MIN_TRANSFER,
  startBankTransfer,
  startCardPayment,
  verifyCardPayment,
} from "@/lib/api/ride";
import { naira, statusText } from "@/lib/format";

// "online" = pay by card or bank transfer into the wallet, then the ride is paid from the wallet
type PayKey = "cash" | "wallet" | "online" | `card:${string}`;

/** Earliest time a ride can be scheduled for (rounded up to 5 min), as a datetime-local value. */
function toLocalInput(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function minScheduleValue(): string {
  // 35 min ahead (backend needs 30 at the moment of booking), rounded up to 5 min
  const d = new Date(Date.now() + 35 * 60 * 1000);
  d.setMinutes(Math.ceil(d.getMinutes() / 5) * 5, 0, 0);
  return toLocalInput(d);
}
/** Latest time a ride can be scheduled for: 7 days ahead. */
function maxScheduleValue(): string {
  return toLocalInput(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000 - 60 * 1000));
}

// A bank transfer we're waiting for survives a page refresh: saved in this browser
const TRANSFER_KEY = "olakz.ride.pendingTransfer";
type PendingTransfer = { t: BankTransfer; option: RideOption; scheduledAt?: string };
type SavedTransfer = PendingTransfer & { userId: string; pickup: Place; dropoff: Place; note: string };

function loadTransfer(userId: string): SavedTransfer | null {
  try {
    const v = JSON.parse(localStorage.getItem(TRANSFER_KEY) ?? "null") as SavedTransfer | null;
    if (!v || v.userId !== userId || !v.t?.id) return null;
    // Keep it a little past expiry so the screen can say "expired" instead of vanishing
    if (new Date(v.t.expiresAt).getTime() < Date.now() - 10 * 60 * 1000) return null;
    return v;
  } catch {
    return null;
  }
}

// A card payment on Flutterwave's page: saved before leaving so we can finish on return
const CARD_KEY = "olakz.ride.pendingCardPayment";
type SavedCardPay = { userId: string; txRef: string; option: RideOption; scheduledAt?: string; pickup: Place; dropoff: Place; note: string; at: number };

function loadCardPay(userId: string): SavedCardPay | null {
  try {
    const v = JSON.parse(localStorage.getItem(CARD_KEY) ?? "null") as SavedCardPay | null;
    if (!v || v.userId !== userId || !v.txRef) return null;
    if (Date.now() - v.at > 3 * 60 * 60 * 1000) return null; // older than 3 hours: forget it
    return v;
  } catch {
    return null;
  }
}
const clearCardPay = () => { try { localStorage.removeItem(CARD_KEY); } catch { /* ignore */ } };

/** Customers who signed up with Google may have no phone yet; drivers need one. */
function PhoneNeeded() {
  const { savePhone } = useAuth();
  const [phone, setPhone] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const p = phone.replace(/\s+/g, "");
    if (!PHONE_RE.test(p)) { setError("Enter a Nigerian phone number, e.g. 08012345678."); return; }
    setError(null);
    setBusy(true);
    try {
      await savePhone(p);
    } catch (err: any) {
      setError(err?.message ?? "Couldn't save your number. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={save} className="rounded-lg border border-amber-200 bg-amber-50 p-3">
      <label htmlFor="booking-phone" className="block text-sm font-semibold">Add your phone number</label>
      <p className="mt-0.5 text-xs text-gray-600">Your driver uses it to reach you. We ask only once.</p>
      <div className="mt-2 flex gap-2">
        <input id="booking-phone" type="tel" autoComplete="tel" placeholder="08012345678" value={phone} onChange={(e) => setPhone(e.target.value)} className={`${inputCls} bg-white`} />
        <Button type="submit" disabled={busy}>{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save"}</Button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
    </form>
  );
}

function BookRide() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const userId = user?.id ?? null;
  // Visitor pressed Book → sign-in panel; after sign-in we book what they chose
  const [askSignIn, setAskSignIn] = React.useState(false);
  const [pendingBook, setPendingBook] = React.useState<{ optionId: string; price: number; scheduledAt?: string } | null>(null);
  const payTouched = React.useRef(false);
  // First the welcome screen (where from / where to), then the booking screen
  const [stage, setStage] = React.useState<"start" | "book">("start");
  const [pickup, setPickup] = React.useState<Place | null>(null);
  const [dropoff, setDropoffPlace] = React.useState<Place | null>(null);

  const [cart, setCart] = React.useState<{ id: string; pickupKey: string } | null>(null);
  const [options, setOptions] = React.useState<RideOption[]>([]);
  const [route, setRoute] = React.useState<{ distanceText?: string; durationText?: string } | null>(null);
  const [optionId, setOptionId] = React.useState<string | null>(null);
  const [pricing, setPricing] = React.useState(false);
  const [priceError, setPriceError] = React.useState<string | null>(null);

  const [when, setWhen] = React.useState<"now" | "later">("now");
  const [scheduleAt, setScheduleAt] = React.useState("");
  const [note, setNote] = React.useState("");

  const [wallet, setWallet] = React.useState<number | null>(null);
  const [cards, setCards] = React.useState<SavedCard[]>([]);
  const [pay, setPay] = React.useState<PayKey>("cash");
  const [onlineMethod, setOnlineMethod] = React.useState<"card" | "transfer">("card");
  // Back from Flutterwave: confirming the card payment
  const [cardCheck, setCardCheck] = React.useState(false);

  const [booking, setBooking] = React.useState(false);
  const [bookError, setBookError] = React.useState<string | null>(null);
  const [activeRide, setActiveRide] = React.useState<RideSummary | null>(null);
  // Pay online: the transfer we're waiting for, and the ride it pays for
  const [transfer, setTransferState] = React.useState<PendingTransfer | null>(null);
  // Paid, waiting for the booking to be ready (e.g. just after a refresh)
  const [paidFor, setPaidFor] = React.useState<{ option: RideOption; scheduledAt?: string } | null>(null);
  const setTransfer = (v: PendingTransfer | null) => {
    setTransferState(v);
    try {
      if (v && userId && pickup && dropoff) {
        localStorage.setItem(TRANSFER_KEY, JSON.stringify({ ...v, userId, pickup, dropoff, note } satisfies SavedTransfer));
      } else if (!v) {
        localStorage.removeItem(TRANSFER_KEY);
      }
    } catch { /* storage full or blocked: the screen still works until refresh */ }
  };

  // After a refresh: bring back the transfer screen and the trip it pays for
  React.useEffect(() => {
    if (authLoading || !userId || transfer) return;
    const saved = loadTransfer(userId);
    if (!saved) return;
    setPickup(saved.pickup);
    setDropoffPlace(saved.dropoff);
    setNote(saved.note ?? "");
    setOptionId(saved.option.id);
    setPay("online");
    payTouched.current = true;
    setStage("book");
    setTransferState({ t: saved.t, option: saved.option, scheduledAt: saved.scheduledAt });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading, userId]);

  // Back from Flutterwave's card page: restore the trip, confirm the payment, then book
  React.useEffect(() => {
    if (authLoading || !userId) return;
    const saved = loadCardPay(userId);
    if (!saved) return;
    const params = new URLSearchParams(window.location.search);
    const urlRef = params.get("tx_ref");
    if (urlRef && urlRef !== saved.txRef) return; // not the payment we saved
    const cancelled = params.get("status") === "cancelled";
    window.history.replaceState(null, "", "/ride"); // drop Flutterwave's query

    setPickup(saved.pickup);
    setDropoffPlace(saved.dropoff);
    setNote(saved.note ?? "");
    setOptionId(saved.option.id);
    setPay("online");
    setOnlineMethod("card");
    payTouched.current = true;
    setStage("book");
    setCardCheck(true);

    let stop = false;
    (async () => {
      // The webhook or Flutterwave can lag a few seconds behind the customer
      for (let i = 0; i < 8 && !stop; i++) {
        let status: "paid" | "pending" | "failed" = "pending";
        try {
          status = await verifyCardPayment(saved.txRef);
        } catch { /* network blip: try again */ }
        if (stop) return;
        if (status === "paid") {
          setCardCheck(false);
          setPaidFor({ option: saved.option, scheduledAt: saved.scheduledAt });
          return;
        }
        if (status === "failed" || (cancelled && i >= 1)) {
          clearCardPay();
          setCardCheck(false);
          setBookError(cancelled ? "You cancelled the card payment. Nothing was charged." : "The card payment didn't go through. Please try again or choose another way to pay.");
          return;
        }
        await new Promise((r) => setTimeout(r, 3000));
      }
      if (stop) return;
      clearCardPay();
      setCardCheck(false);
      setBookError("We couldn't confirm your card payment yet. If you were charged, the money will reach your Olakz wallet shortly; then choose Wallet and press Book.");
    })();
    return () => { stop = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authLoading, userId]);

  // Signed in: wallet, saved cards, and any ride already in progress
  React.useEffect(() => {
    if (!userId) {
      setWallet(null);
      setCards([]);
      setActiveRide(null);
      setCart(null);
      // Screen only: the saved copy belongs to one account and is restored after sign-in
      setTransferState(null);
      setPay((p) => (p === "online" ? p : "cash"));
      return;
    }
    getWalletBalance().then(setWallet);
    getSavedCards().then((c) => {
      setCards(c);
      const def = c.find((x) => x.isDefault);
      // Don't switch payment under someone who already chose, or who is mid-booking
      if (def && !payTouched.current) setPay(`card:${def.id}`);
    });
    getRideHistory(5)
      .then((rides) => setActiveRide(rides.find((r) => isActiveStatus(r.status)) ?? null))
      .catch(() => undefined);
  }, [userId]);

  // Prices: a booking starts from the pickup point, then the destination gives the prices
  const pickupKey = pickup ? `${pickup.latitude},${pickup.longitude}` : "";
  React.useEffect(() => {
    setPriceError(null);
    if (!pickup || !dropoff || authLoading) {
      setOptions([]);
      setRoute(null);
      return;
    }
    let active = true;
    (async () => {
      setPricing(true);
      try {
        let res;
        if (!userId) {
          // Visitor: prices only, nothing saved until they sign in to book
          res = await getGuestQuote(pickup, dropoff);
        } else {
          let cartId = cart?.pickupKey === pickupKey ? cart.id : null;
          if (!cartId) {
            const c = await createRideCart(pickup);
            cartId = c.cartId;
            if (active) setCart({ id: cartId, pickupKey });
          }
          res = await setDropoff(cartId, dropoff);
        }
        if (!active) return;
        setOptions(res.options);
        setRoute(res.route);
        setOptionId((cur) => (cur && res.options.some((o) => o.id === cur) ? cur : res.options[0]?.id ?? null));
        if (res.options.length === 0) setPriceError("No rides are available for this trip right now.");
      } catch (e: any) {
        if (active) {
          setOptions([]);
          setPriceError(e?.message ?? "Couldn't get prices. Please try again.");
        }
      } finally {
        if (active) setPricing(false);
      }
    })();
    return () => { active = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pickupKey, dropoff?.latitude, dropoff?.longitude, userId, authLoading]);

  const selected = options.find((o) => o.id === optionId) ?? null;

  // Pay online books from the wallet once the transfer has landed, like an app wallet ride
  const paymentChoice = (): PaymentChoice =>
    pay === "cash" ? { type: "cash" } : pay === "wallet" || pay === "online" ? { type: "wallet" } : { type: "card", cardId: pay.slice(5) };

  /** Checks the pickup time. Returns { ok, scheduledAt } or shows the problem. */
  const checkTime = (): { ok: boolean; scheduledAt?: string } => {
    if (when !== "later") return { ok: true };
    if (!scheduleAt) { setBookError("Choose a date and time for your ride."); return { ok: false }; }
    const d = new Date(scheduleAt);
    if (Number.isNaN(d.getTime()) || d.getTime() < Date.now() + 30 * 60 * 1000) {
      setBookError("Scheduled rides must be at least 30 minutes from now.");
      return { ok: false };
    }
    if (d.getTime() > Date.now() + 7 * 24 * 60 * 60 * 1000) {
      setBookError("You can schedule a ride up to 7 days ahead.");
      return { ok: false };
    }
    return { ok: true, scheduledAt: d.toISOString() };
  };

  const onBookPressed = () => {
    if (!selected) return;
    setBookError(null);
    const t = checkTime();
    if (!t.ok) return;
    if (!userId) {
      // Sign in (or sign up) first; then book this exact choice. Lock the
      // payment they saw (cash) so loading their saved cards can't change it.
      payTouched.current = true;
      setAskSignIn(true);
      return;
    }
    book(selected, t.scheduledAt);
  };

  // Just signed in from the panel: book what they chose, unless the price moved
  React.useEffect(() => {
    if (!pendingBook || !userId || pricing || !cart) return;
    setPendingBook(null);
    if (!user?.phone) {
      setBookError("Add your phone number below, then press Book.");
      return;
    }
    const opt = options.find((o) => o.id === pendingBook.optionId);
    if (!opt) {
      setBookError("That ride type isn't available any more. Please choose another.");
      return;
    }
    if (Math.round(opt.price) !== Math.round(pendingBook.price)) {
      setBookError(`The price is now ${naira(opt.price, opt.currency)}. Press Book to confirm.`);
      return;
    }
    book(opt, pendingBook.scheduledAt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingBook, userId, pricing, cart, options]);

  const book = async (option: RideOption, scheduledAt?: string) => {
    if (!pickup || !dropoff || !cart) return;
    setBookError(null);
    if (!user?.phone) {
      setBookError("Add your phone number so your driver can reach you.");
      return;
    }
    if (pay === "wallet" && wallet !== null && wallet < option.price) {
      setBookError(`Your wallet has ${naira(wallet)}, which is less than this ride (${naira(option.price)}). Choose "Pay online" to pay the rest by card or bank transfer.`);
      return;
    }
    if (pay === "online") {
      await payOnline(option, scheduledAt);
      return;
    }
    await placeRide(option, scheduledAt, paymentChoice());
  };

  /** Pay online: pay whatever the wallet is short of this fare (card or transfer), then book from the wallet. */
  const payOnline = async (option: RideOption, scheduledAt?: string, method: "card" | "transfer" = onlineMethod) => {
    setBooking(true);
    try {
      const balance = await getWalletBalance();
      if (balance === null) {
        setBookError("Couldn't check your wallet. Please try again.");
        return;
      }
      setWallet(balance);
      const short = Math.ceil(option.price - balance);
      if (short <= 0) {
        // Enough in the wallet already
        await placeRide(option, scheduledAt, { type: "wallet" });
        return;
      }
      // At least ₦100 (Flutterwave minimum); anything extra stays in the wallet
      const amount = Math.max(short, MIN_TRANSFER);
      if (method === "card") {
        if (!pickup || !dropoff || !userId) return;
        const { txRef, link } = await startCardPayment(amount, `${window.location.origin}/ride`);
        // Remember the trip, so we can book it when Flutterwave sends them back
        localStorage.setItem(CARD_KEY, JSON.stringify({
          userId, txRef, option, scheduledAt, pickup, dropoff, note, at: Date.now(),
        } satisfies SavedCardPay));
        window.location.assign(link);
        return;
      }
      const t = await startBankTransfer(amount);
      setTransfer({ t, option, scheduledAt });
    } catch (e: any) {
      setBookError(e?.message ?? "Couldn't start the payment. Please try again.");
    } finally {
      setBooking(false);
    }
  };

  /** The transfer landed in the wallet: book the ride it was for (once the booking is ready). */
  const onTransferPaid = () => {
    if (transfer) setPaidFor(transfer);
  };

  React.useEffect(() => {
    if (!paidFor || !cart || pricing || booking) return;
    const { option, scheduledAt } = paidFor;
    setPaidFor(null);
    getWalletBalance().then(setWallet);
    const current = options.find((o) => o.id === option.id) ?? option;
    placeRide(current, scheduledAt, { type: "wallet" }).then((ok) => {
      if (ok) {
        try { localStorage.removeItem(TRANSFER_KEY); } catch { /* ignore */ }
        clearCardPay();
        return;
      }
      clearCardPay();
      // Money is safe in the wallet; let them try again from there
      setTransfer(null);
      payTouched.current = true;
      setPay("wallet");
      setBookError((msg) => `${msg ?? "Couldn't book your ride."} Your payment is in your Olakz wallet; press Book to try again.`);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paidFor, cart, pricing, booking, options]);

  /** Sends the booking. Returns true when the ride was created. */
  const placeRide = async (option: RideOption, scheduledAt: string | undefined, payment: PaymentChoice): Promise<boolean> => {
    if (!pickup || !dropoff || !cart) return false;
    setBooking(true);
    try {
      const result = await requestRide({
        cartId: cart.id,
        pickup,
        dropoff,
        optionId: option.id,
        payment,
        scheduledAt,
        note,
      });
      if (result.kind === "card_needs_otp") {
        // The website can't finish a bank OTP yet: release the pending booking
        if (result.rideId) await cancelRide(result.rideId, "Card needs OTP confirmation (web)").catch(() => undefined);
        setBookError("Your bank needs an extra confirmation for this card, which the website can't do yet. Please choose \"Pay online\", cash, or book in the app.");
        return false;
      }
      router.push(`/ride/${result.rideId}`);
      return true;
    } catch (e: any) {
      setBookError(e?.message ?? "Couldn't book your ride. Please try again.");
      return false;
    } finally {
      setBooking(false);
    }
  };

  const payOptions: { key: PayKey; label: string; hint?: string; icon: React.ReactNode }[] = [
    { key: "cash", label: "Cash", hint: "Pay the driver at the end", icon: <Banknote className="h-4 w-4" /> },
    { key: "online", label: "Pay online", hint: "Card or bank transfer", icon: <CreditCard className="h-4 w-4" /> },
    // Wallet and saved cards belong to an account, so they show after sign-in
    ...(!userId ? [] : [{ key: "wallet" as PayKey, label: "Wallet", hint: wallet === null ? undefined : `Balance ${naira(wallet)}`, icon: <Wallet className="h-4 w-4" /> },
    ...cards.map((c) => ({
      key: `card:${c.id}` as PayKey,
      label: `${c.brand} •••• ${c.last4}`,
      hint: c.isDefault ? "Default card" : undefined,
      icon: <CreditCard className="h-4 w-4" />,
    }))]),
  ];

  if (stage === "start") {
    return (
      <RideHero
        pickup={pickup}
        dropoff={dropoff}
        onPickup={setPickup}
        onDropoff={setDropoffPlace}
        preparing={pricing}
        activeRide={activeRide}
        onContinue={() => {
          setStage("book");
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-6 md:py-10 lg:grid-cols-[420px_1fr]">
      <div className="space-y-4">
        {activeRide && (
          <Link
            href={`/ride/${activeRide.id}`}
            className="flex items-center justify-between rounded-xl border border-mainBlue/30 bg-mainBlue/5 px-4 py-3 text-sm"
          >
            <span>
              <span className="font-semibold">You have a ride in progress</span>
              <span className="block text-gray-600">{statusText(activeRide.status)}</span>
            </span>
            <ArrowRight className="h-4 w-4 text-mainBlue" />
          </Link>
        )}

        <section className="rounded-2xl bg-white p-5 shadow-lg shadow-gray-100">
          <h1 className="text-xl font-bold">Book a ride</h1>
          <div className="mt-4 space-y-3">
            <PlaceInput label="Pickup" placeholder="Where should we pick you up?" value={pickup} onChange={setPickup} allowCurrentLocation autoFocus />
            <PlaceInput
              label="Destination"
              placeholder="Where are you going?"
              value={dropoff}
              onChange={setDropoffPlace}
              near={pickup}
              dotColor="#111827"
            />
          </div>
          {route?.distanceText && (
            <p className="mt-3 text-xs text-gray-500">
              About {route.distanceText}{route.durationText ? ` · ${route.durationText}` : ""}
            </p>
          )}
        </section>

        {(pricing || options.length > 0 || priceError) && (
          <section className="rounded-2xl bg-white p-5 shadow-lg shadow-gray-100">
            <h2 className="font-bold">Choose a ride</h2>
            {pricing && (
              <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                <Loader2 className="h-4 w-4 animate-spin" /> Getting prices…
              </div>
            )}
            {!pricing && priceError && <p className="mt-3 text-sm text-red-600">{priceError}</p>}
            {!pricing && options.length > 0 && (
              <div className="mt-3 space-y-2" role="radiogroup" aria-label="Ride type">
                {options.map((o) => {
                  const on = o.id === optionId;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      disabled={!!transfer}
                      onClick={() => setOptionId(o.id)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition ${on ? "border-mainBlue bg-mainBlue/5" : "border-gray-200 hover:border-gray-300"}`}
                    >
                      <Car className={`h-6 w-6 ${on ? "text-mainBlue" : "text-gray-400"}`} />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{o.title}</span>
                        {(o.description || o.durationMinutes) && (
                          <span className="block truncate text-xs text-gray-500">
                            {o.description ?? `About ${Math.round(o.durationMinutes!)} min`}
                          </span>
                        )}
                      </span>
                      <span className="font-bold">{naira(o.price, o.currency)}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {selected && !pricing && (
          <section className="space-y-5 rounded-2xl bg-white p-5 shadow-lg shadow-gray-100">
            <div>
              <h2 className="font-bold">When</h2>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(["now", "later"] as const).map((w) => (
                  <button
                    key={w}
                    type="button"
                    aria-pressed={when === w}
                    onClick={() => { setWhen(w); if (w === "later" && !scheduleAt) setScheduleAt(minScheduleValue()); }}
                    className={`flex h-10 items-center justify-center gap-2 rounded-lg border text-sm font-semibold ${when === w ? "border-mainBlue bg-mainBlue/5 text-mainBlue" : "border-gray-200"}`}
                  >
                    {w === "now" ? "Now" : <><Clock className="h-4 w-4" /> Schedule</>}
                  </button>
                ))}
              </div>
              {when === "later" && (
                <input
                  type="datetime-local"
                  aria-label="Pickup date and time"
                  min={minScheduleValue()}
                  max={maxScheduleValue()}
                  value={scheduleAt}
                  onChange={(e) => setScheduleAt(e.target.value)}
                  className="mt-2 h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-mainBlue"
                />
              )}
            </div>

            <div>
              <h2 className="font-bold">Pay with</h2>
              <div className="mt-2 space-y-2" role="radiogroup" aria-label="Payment method">
                {payOptions.map((p) => {
                  const on = pay === p.key;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      disabled={!!transfer || cardCheck}
                      onClick={() => { payTouched.current = true; setPay(p.key); }}
                      className={`flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left text-sm ${on ? "border-mainBlue bg-mainBlue/5" : "border-gray-200"}`}
                    >
                      <span className={on ? "text-mainBlue" : "text-gray-500"}>{p.icon}</span>
                      <span className="flex-1 font-medium">{p.label}</span>
                      {p.hint && <span className="text-xs text-gray-500">{p.hint}</span>}
                    </button>
                  );
                })}
              </div>
              {pay === "online" && (
                <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Pay online with">
                  {([["card", "Card", <CreditCard key="c" className="h-4 w-4" />], ["transfer", "Bank transfer", <Landmark key="t" className="h-4 w-4" />]] as const).map(([m, label, icon]) => (
                    <button
                      key={m}
                      type="button"
                      role="radio"
                      aria-checked={onlineMethod === m}
                      disabled={!!transfer || cardCheck}
                      onClick={() => setOnlineMethod(m)}
                      className={`flex h-10 items-center justify-center gap-2 rounded-lg border text-sm font-semibold ${onlineMethod === m ? "border-mainBlue bg-mainBlue/5 text-mainBlue" : "border-gray-200"}`}
                    >
                      {icon} {label}
                    </button>
                  ))}
                </div>
              )}
              <p className="mt-2 text-xs text-gray-500">
                {pay === "online"
                  ? `${onlineMethod === "card"
                      ? "You'll pay on Flutterwave's secure page, then come back here and your ride books."
                      : "You'll get a one-time account to transfer to."} We only charge what your wallet is short of the fare; anything left over stays in your Olakz wallet. The final fare can change with waiting time or a different route; the difference is taken from or returned to your wallet.`
                  : pay === "wallet"
                  ? "The final fare can change with waiting time or a different route; the difference is taken from or returned to your wallet."
                  : userId ? "To add a new card, use the Olakz app." : "Wallet and saved cards show after you sign in."}
              </p>
            </div>

            <div>
              <label htmlFor="note" className="font-bold">Note for the driver <span className="font-normal text-gray-400">(optional)</span></label>
              <input
                id="note"
                maxLength={200}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. I'm at the main gate"
                className="mt-2 h-11 w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-mainBlue"
              />
            </div>

            {userId && !user?.phone && <PhoneNeeded />}

            {bookError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{bookError}</p>}

            {cardCheck ? (
              <div className="flex items-center gap-2 rounded-xl border border-mainBlue/30 bg-mainBlue/5 p-4 text-sm" aria-live="polite">
                <Loader2 className="h-4 w-4 animate-spin text-mainBlue" /> Confirming your card payment…
              </div>
            ) : transfer ? (
              <BankTransferPanel
                key={transfer.t.id}
                transfer={transfer.t}
                rideLabel={`${transfer.option.title} (${naira(transfer.option.price, transfer.option.currency)})`}
                onPaid={onTransferPaid}
                onCancel={() => setTransfer(null)}
                onRetry={() => {
                  const { option, scheduledAt } = transfer;
                  setTransfer(null);
                  payOnline(option, scheduledAt, "transfer");
                }}
              />
            ) : askSignIn && !userId ? (
              <div className="rounded-xl border border-gray-200 p-4">
                <EmailCodeSignIn
                  title="Sign in to book"
                  subtitle={`${selected.title} · ${naira(selected.price, selected.currency)}. Enter your email and we'll send you a code. New here? It takes a minute.`}
                  onSignedIn={() => {
                    const t = checkTime();
                    setAskSignIn(false);
                    if (t.ok) setPendingBook({ optionId: selected.id, price: selected.price, scheduledAt: t.scheduledAt });
                  }}
                />
                <button type="button" onClick={() => setAskSignIn(false)} className="mt-3 text-sm text-gray-500 hover:underline">
                  Back
                </button>
              </div>
            ) : (
              <Button className="w-full text-base" onClick={onBookPressed} disabled={booking || !!pendingBook || (!!userId && !user?.phone)}>
                {booking || pendingBook ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  `${when === "later" ? "Schedule" : "Book"} ${selected.title} · ${naira(selected.price, selected.currency)}`
                )}
              </Button>
            )}
          </section>
        )}

        {userId && (
          <p className="text-center text-sm">
            <Link href="/rides" className="font-semibold text-mainBlue hover:underline">See my rides</Link>
          </p>
        )}
      </div>

      <RideMap pickup={pickup} dropoff={dropoff} className="order-first h-64 overflow-hidden rounded-2xl lg:order-none lg:sticky lg:top-6 lg:h-[calc(100vh-8rem)]" />
    </div>
  );
}

// Open to everyone: visitors see prices first and sign in only to book.
export default function RidePage() {
  return <BookRide />;
}
