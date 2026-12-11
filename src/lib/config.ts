/** Website settings, from NEXT_PUBLIC_* environment variables (see .env.example). */
export const config = {
  apiUrl: (process.env.NEXT_PUBLIC_API_URL || 'https://olakzride.duckdns.org').replace(/\/+$/, ''),
  socketUrl: (process.env.NEXT_PUBLIC_SOCKET_URL || process.env.NEXT_PUBLIC_API_URL || 'https://olakzride.duckdns.org').replace(/\/+$/, ''),
  googleMapsKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
  googleClientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '',
  rideServiceChannelId: process.env.NEXT_PUBLIC_RIDE_SERVICE_CHANNEL_ID || '88eea5ae-b3ac-4a4d-ad22-84224f4c03a0',
};
