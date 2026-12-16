This is  [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Ride booking on the website

Anybobay can price a trip; riders sign in only when they press Book. Then they can follow the ride live and see past rides:

| Page | What it does |
|---|---|
| `/login`, `/signup` | No password: enter an email and get a 4-digit code. New emails also give name and phone. Google sign-in too |
| `/ride` | Book a ride: pickup, destination, ride type and price, now or scheduled. Visitors see prices without an account and sign in at "Book". Pay with cash, or wallet / saved card once signed in |
| `/ride/[id]` | Live trip: finding a driver, driver details and location, cancel, rate and tip |
| `/rides` | Ride history |

It uses the Olakz backend (API gateway) for everything. Code: `src/app/(booking)`, `src/components/booking`, `src/lib/api`.

**Setup:** copy `.env.example` to `.env.local` and fill it in:

- `NEXT_PUBLIC_API_URL` / `NEXT_PUBLIC_SOCKET_URL`: the backend gateway.
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Google Maps JavaScript API key, restricted to this site's domains.
- `NEXT_PUBLIC_GOOGLE_CLIENT_ID`: the same Google OAuth Web client ID the backend uses; add this site's domains under "Authorized JavaScript origins".

**Backend:** add this site's address (e.g. `https://olakz.com`) to the gateway's `ALLOWED_ORIGINS`, or the browser will block the requests.

**Local testing against a local backend:** the gateway uses port 3000, so run the site on another port: `npm run dev -- -p 3100`, and add `http://localhost:3100` to the gateway's `ALLOWED_ORIGINS`.

**Backend endpoints for visitors** (no sign-in, rate-limited per IP at the gateway): `POST /api/ride/quote` for prices and `/api/ride/public/autocomplete|place-details|reverse-geocode` for address search. Sign-in uses `POST /api/auth/email-code/start` and `/verify`.

**Not on the website yet:** adding a new card (riders add cards in the app), stops along the way, and in-trip chat. If a saved card needs a bank OTP, the website cancels that booking and asks the rider to use wallet or cash.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
