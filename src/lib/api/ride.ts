import { api, tokens } from './client';
import { config } from '@/lib/config';

export interface Place {
  latitude: number;
  longitude: number;
  address: string;
}

export interface RideOption {
  id: string;
  title: string;
  price: number;
  currency: string;
  description?: string;
  distanceKm?: number;
  durationMinutes?: number;
}

export type RideStatus =
  | 'searching'
  | 'driver_assigned'
  | 'accepted'
  | 'arrived'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | string;

export interface DriverInfo {
  id: string;
  name: string;
  phone: string | null;
  rating: number;
  photo: string | null;
  vehicle: { plateNumber?: string; manufacturer?: string; model?: string; color?: string } | null;
  location?: { latitude: number; longitude: number } | null;
}

export interface Ride {
  id: string;
  status: RideStatus;
  pickup: Place | null;
  dropoff: Place | null;
  fare: number;
  finalFare?: number | null;
  paymentMethod?: string;
  vehicleTitle?: string;
  scheduledAt?: string | null;
  createdAt?: string;
  driver: DriverInfo | null;
  raw: any;
}

export type PaymentChoice =
  | { type: 'cash' }
  | { type: 'wallet' }
  | { type: 'card'; cardId: string };

// ── Address search (Google, via the backend) ─────────────────────────────────
// Signed-in riders use the normal endpoints; visitors use the public copies
// (same results, rate-limited per IP) so they can price a trip before signing in.

const signedIn = () => !!(tokens.access || tokens.refresh);
const locationsPath = (name: 'autocomplete' | 'place-details' | 'reverse-geocode') =>
  signedIn() ? `/api/locations/${name}` : `/api/ride/public/${name}`;

export interface PlaceSuggestion { placeId: string; main: string; secondary: string; description: string }

export async function searchPlaces(input: string, near?: { latitude: number; longitude: number }, sessionToken?: string): Promise<PlaceSuggestion[]> {
  if (input.trim().length < 2) return [];
  const res = await api<{ data: { predictions: any[] } }>('GET', locationsPath('autocomplete'), {
    auth: signedIn(),
    query: {
      input: input.trim(),
      ...(near && { location: `${near.latitude},${near.longitude}` }),
      ...(sessionToken && { sessiontoken: sessionToken }),
    },
  });
  return (res.data?.predictions ?? []).map((p: any) => ({
    placeId: p.place_id,
    main: p.structured_formatting?.main_text ?? p.description,
    secondary: p.structured_formatting?.secondary_text ?? '',
    description: p.description,
  }));
}

export async function placeDetails(placeId: string, sessionToken?: string): Promise<Place> {
  const res = await api<{ data: { result: any } }>('GET', locationsPath('place-details'), {
    auth: signedIn(),
    query: { place_id: placeId, ...(sessionToken && { sessiontoken: sessionToken }) },
  });
  const r = res.data?.result ?? {};
  const loc = r.geometry?.location ?? {};
  return {
    latitude: Number(loc.lat),
    longitude: Number(loc.lng),
    address: r.formatted_address || r.name || '',
  };
}

export async function reverseGeocode(latitude: number, longitude: number): Promise<string> {
  const res = await api<{ data: any }>('GET', locationsPath('reverse-geocode'), {
    auth: signedIn(),
    query: { latitude, longitude },
  });
  const d = res.data ?? {};
  return d.formattedAddress || d.formatted_address || d.address || `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
}

// ── Booking ──────────────────────────────────────────────────────────────────

function toOptions(variants: any[] | undefined): RideOption[] {
  return (variants ?? []).map((v: any) => ({
    id: v.id,
    title: v.title,
    price: Number(v.calculated_price?.calculated_amount ?? 0),
    currency: v.calculated_price?.currency_code ?? 'NGN',
    description: v.metadata?.description,
    distanceKm: v.metadata?.distance_km,
    durationMinutes: v.metadata?.duration_minutes,
  }));
}

export interface Quote {
  options: RideOption[];
  route: { distanceText?: string; durationText?: string } | null;
}

/** Prices for a trip before signing in. Nothing is saved; booking still needs a cart. */
export async function getGuestQuote(pickup: Place, dropoff: Place): Promise<Quote> {
  const res = await api<{ data: { variants: any[]; route?: any } }>('POST', '/api/ride/quote', {
    auth: false,
    body: { pickupPoint: pickup, dropoffPoint: dropoff },
  });
  return { options: toOptions(res.data?.variants), route: res.data?.route ?? null };
}

/** Step 1: start a booking from the pickup point. */
export async function createRideCart(pickup: Place): Promise<{ cartId: string }> {
  const res = await api<{ data: { cart: { id: string } } }>('POST', '/api/ride/cart', {
    body: { serviceChannelId: config.rideServiceChannelId, pickupPoint: pickup, passengers: 1 },
  });
  return { cartId: res.data.cart.id };
}

/** Step 2: set the destination; returns the ride types with prices for this trip. */
export async function setDropoff(cartId: string, dropoff: Place): Promise<Quote> {
  const res = await api<{ data: { variants: any[]; route?: any } }>('PUT', `/api/carts/${cartId}/dropoff`, {
    body: { dropoffPoint: dropoff },
  });
  return { options: toOptions(res.data?.variants), route: res.data?.route ?? null };
}

export type BookResult =
  | { kind: 'booked'; rideId: string }
  | { kind: 'card_needs_otp'; rideId: string | null; message: string };

/** Step 3: book the ride. */
export async function requestRide(input: {
  cartId: string;
  pickup: Place;
  dropoff: Place;
  optionId: string;
  payment: PaymentChoice;
  scheduledAt?: string;
  note?: string;
}): Promise<BookResult> {
  const res = await api<{ data: any }>('POST', '/api/ride/request', {
    body: {
      cartId: input.cartId,
      pickupLocation: input.pickup,
      dropoffLocation: input.dropoff,
      vehicleVariantId: input.optionId,
      paymentMethod: input.payment,
      ...(input.scheduledAt && { scheduledAt: input.scheduledAt }),
      ...(input.note?.trim() && { specialRequests: input.note.trim() }),
    },
  });
  const d = res.data ?? {};
  if (d.status === 'pending_authorization') {
    return { kind: 'card_needs_otp', rideId: d.ride_id ?? null, message: d.message ?? 'Your bank needs extra confirmation.' };
  }
  return { kind: 'booked', rideId: d.ride?.id };
}

// ── Trip ─────────────────────────────────────────────────────────────────────

function toPlace(p: any): Place | null {
  if (!p) return null;
  const lat = Number(p.latitude ?? p.lat);
  const lng = Number(p.longitude ?? p.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return { latitude: lat, longitude: lng, address: p.address ?? '' };
}

export function toRide(r: any): Ride {
  const d = r?.driver;
  return {
    id: r.id,
    status: r.status,
    pickup: toPlace(r.pickupLocation ?? r.pickup_location),
    dropoff: toPlace(r.dropoffLocation ?? r.dropoff_location),
    fare: Number(r.estimatedFare ?? r.estimated_fare ?? 0),
    finalFare: r.finalFare ?? r.final_fare ?? null,
    paymentMethod: r.payment_method ?? r.paymentMethod,
    vehicleTitle: r.variant?.title,
    scheduledAt: r.scheduled_at ?? r.scheduledAt ?? null,
    createdAt: r.createdAt ?? r.created_at,
    driver: d
      ? {
        id: d.id,
        name: d.name ?? 'Your driver',
        phone: d.phone ?? null,
        rating: Number(d.rating ?? 0),
        photo: d.photo ?? null,
        vehicle: d.vehicle ?? null,
        location: toPlace(d.location ?? d.currentLocation),
      }
      : null,
    raw: r,
  };
}

export async function getRideStatus(rideId: string): Promise<Ride> {
  const res = await api<{ data: { ride: any } }>('GET', `/api/ride/${rideId}/status`);
  return toRide(res.data.ride);
}

export async function cancelRide(rideId: string, reason?: string): Promise<void> {
  await api('POST', `/api/ride/${rideId}/cancel`, { body: reason ? { reason } : {} });
}

export async function rateDriver(rideId: string, stars: number, feedback?: string): Promise<void> {
  await api('POST', `/api/ride/${rideId}/rate`, { body: { stars, ...(feedback?.trim() && { feedback: feedback.trim() }) } });
}

export async function tipDriver(rideId: string, tipAmount: number): Promise<void> {
  await api('POST', `/api/ride/${rideId}/tip`, { body: { tipAmount } });
}

export interface RideSummary {
  id: string;
  status: string;
  pickupAddress: string;
  dropoffAddress: string;
  fare: number;
  createdAt: string;
  scheduledAt?: string | null;
  vehicleTitle?: string;
}

export async function getRideHistory(limit = 20): Promise<RideSummary[]> {
  const res = await api<{ data: { rides: any[] } }>('GET', '/api/ride/history', { query: { limit } });
  return (res.data?.rides ?? []).map((r) => ({
    id: r.id,
    status: r.status,
    pickupAddress: r.pickup_address ?? r.pickupLocation?.address ?? '',
    dropoffAddress: r.dropoff_address ?? r.dropoffLocation?.address ?? '',
    fare: Number(r.final_fare ?? r.estimated_fare ?? 0),
    createdAt: r.created_at,
    scheduledAt: r.scheduled_at ?? null,
    vehicleTitle: r.variant?.title,
  }));
}

// ── Payment ──────────────────────────────────────────────────────────────────

export interface SavedCard { id: string; last4: string; brand: string; isDefault: boolean; expMonth?: string; expYear?: string }

export async function getWalletBalance(): Promise<number | null> {
  try {
    const res = await api<{ data: any }>('GET', '/api/wallet/balance');
    const d = res.data ?? {};
    const b = d.balance ?? d.total_balance ?? d.wallet?.balance;
    return b == null ? null : Number(b);
  } catch {
    return null;
  }
}

export async function getSavedCards(): Promise<SavedCard[]> {
  try {
    const res = await api<{ data: any }>('GET', '/api/payment/cards');
    const list = Array.isArray(res.data) ? res.data : res.data?.cards ?? [];
    return list.map((c: any) => ({
      id: c.id,
      last4: c.card_last4 ?? c.last4 ?? '••••',
      brand: c.card_brand ?? c.brand ?? 'Card',
      isDefault: !!(c.is_default ?? c.isDefault),
      expMonth: c.card_exp_month,
      expYear: c.card_exp_year,
    }));
  } catch {
    return [];
  }
}

// ── Pay online: bank transfer into the wallet ────────────────────────────────
// The backend makes a one-time bank account for the exact amount (valid 2 hours).
// When the customer transfers, Flutterwave tells our server and the money lands
// in their Olakz wallet; the ride is then booked from the wallet, as in the app.

export const MIN_TRANSFER = 100; // backend minimum for a one-time account

export interface BankTransfer {
  id: string;
  accountNumber: string;
  bankName: string;
  accountName: string;
  amount: number;
  expiresAt: string;
  status: 'pending' | 'paid' | 'expired';
}

function toBankTransfer(v: any): BankTransfer {
  return {
    id: v.id,
    accountNumber: v.account_number,
    bankName: v.bank_name,
    accountName: v.account_name,
    amount: Number(v.amount),
    expiresAt: v.expires_at,
    status: v.payment_status ?? 'pending',
  };
}

/** One-time account to receive exactly `amount` naira. */
export async function startBankTransfer(amount: number): Promise<BankTransfer> {
  const res = await api<{ data: { virtual_account: any } }>('POST', '/api/payment/wallet/virtual-account/dynamic', {
    body: { amount },
  });
  return toBankTransfer(res.data.virtual_account);
}

/** Has this transfer arrived? */
export async function getBankTransfer(id: string): Promise<BankTransfer> {
  const res = await api<{ data: { virtual_account: any } }>('GET', `/api/payment/wallet/virtual-account/dynamic/${id}`);
  return toBankTransfer(res.data.virtual_account);
}

// ── Pay online: card on Flutterwave's payment page, into the wallet ─────────
// The card is typed on Flutterwave's page, never on ours. Flutterwave sends the
// customer back to `returnUrl` (adding ?status=&tx_ref=&transaction_id=); the
// backend then confirms with Flutterwave and credits the wallet once.

/** Returns the Flutterwave page to send the customer to. */
export async function startCardPayment(amount: number, returnUrl: string): Promise<{ txRef: string; link: string }> {
  const res = await api<{ data: { tx_ref: string; link: string } }>('POST', '/api/payment/wallet/checkout', {
    body: { amount, redirect_url: returnUrl },
  });
  return { txRef: res.data.tx_ref, link: res.data.link };
}

export type CardPaymentStatus = 'paid' | 'pending' | 'failed';

/** Confirms the payment with Flutterwave (through our server) and credits the wallet if paid. */
export async function verifyCardPayment(txRef: string): Promise<CardPaymentStatus> {
  const res = await api<{ data: { payment_status: CardPaymentStatus } }>('POST', '/api/payment/wallet/checkout/verify', {
    body: { tx_ref: txRef },
  });
  return res.data?.payment_status ?? 'pending';
}

/** Is this ride still going (show the live trip screen)? */
export function isActiveStatus(status: RideStatus): boolean {
  return ['searching', 'driver_assigned', 'accepted', 'arrived', 'in_progress'].includes(status);
}
