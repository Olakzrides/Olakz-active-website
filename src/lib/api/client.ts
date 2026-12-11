import { config } from '@/lib/config';

/**
 * Calls to the Olakz backend.
 *
 *  - Adds the signed-in rider's access token.
 *  - When the token has expired (401), refreshes it once and retries.
 *  - Throws ApiError with the backend's message, ready to show.
 *
 * Tokens are kept in localStorage so a rider stays signed in across visits.
 */

const ACCESS_KEY = 'olakz.accessToken';
const REFRESH_KEY = 'olakz.refreshToken';

export class ApiError extends Error {
  constructor(message: string, public readonly status: number, public readonly body?: unknown) {
    super(message);
    this.name = 'ApiError';
  }
}

function read(key: string): string | null {
  try { return typeof window === 'undefined' ? null : window.localStorage.getItem(key); } catch { return null; }
}
function write(key: string, value: string | null) {
  try {
    if (typeof window === 'undefined') return;
    if (value) window.localStorage.setItem(key, value);
    else window.localStorage.removeItem(key);
  } catch { /* private mode: stay signed in for this tab only */ }
}

export const tokens = {
  get access() { return read(ACCESS_KEY); },
  get refresh() { return read(REFRESH_KEY); },
  set(access: string, refresh?: string) {
    write(ACCESS_KEY, access);
    if (refresh) write(REFRESH_KEY, refresh);
  },
  clear() { write(ACCESS_KEY, null); write(REFRESH_KEY, null); },
};

/** Called when the session can't be refreshed (signed out elsewhere, expired). */
let onSignedOut: (() => void) | null = null;
export function setSignedOutHandler(fn: (() => void) | null) { onSignedOut = fn; }

function messageFrom(body: any, status: number): string {
  const m = body?.message || body?.error?.message || (typeof body?.error === 'string' ? body.error : null);
  if (m) return String(m);
  if (status === 0) return 'No connection. Check your internet and try again.';
  if (status === 401) return 'Please sign in again.';
  if (status >= 500) return 'Something went wrong on our side. Please try again.';
  return 'Something went wrong. Please try again.';
}

let refreshing: Promise<boolean> | null = null;

async function refreshSession(): Promise<boolean> {
  const refreshToken = tokens.refresh;
  if (!refreshToken) return false;
  if (!refreshing) {
    refreshing = (async () => {
      try {
        const res = await fetch(`${config.apiUrl}/api/auth/refresh`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        });
        if (!res.ok) return false;
        const body = await res.json();
        const access = body?.data?.accessToken;
        if (!access) return false;
        tokens.set(access, body?.data?.refreshToken);
        return true;
      } catch {
        return false;
      } finally {
        setTimeout(() => { refreshing = null; }, 0);
      }
    })();
  }
  return refreshing;
}

type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export async function api<T = any>(
  method: Method,
  path: string,
  options: { body?: unknown; query?: Record<string, string | number | undefined>; auth?: boolean } = {},
): Promise<T> {
  const { body, query, auth = true } = options;
  const qs = query
    ? '?' + Object.entries(query)
      .filter(([, v]) => v !== undefined && v !== '')
      .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
      .join('&')
    : '';
  const url = `${config.apiUrl}${path}${qs === '?' ? '' : qs}`;

  const send = async () => {
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const access = auth ? tokens.access : null;
    if (access) headers.Authorization = `Bearer ${access}`;
    return fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  };

  let res: Response;
  try {
    res = await send();
    if (res.status === 401 && auth && tokens.refresh) {
      if (await refreshSession()) res = await send();
      else { tokens.clear(); onSignedOut?.(); }
    }
  } catch {
    throw new ApiError(messageFrom(null, 0), 0);
  }

  const text = await res.text();
  let parsed: any = null;
  try { parsed = text ? JSON.parse(text) : null; } catch { parsed = null; }

  if (!res.ok || parsed?.success === false) throw new ApiError(messageFrom(parsed, res.status), res.status, parsed);
  return parsed as T;
}
