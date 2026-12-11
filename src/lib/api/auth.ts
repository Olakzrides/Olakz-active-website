import { api, tokens } from './client';

export interface User {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  phone: string | null;
  avatarUrl: string | null;
  roles?: string[];
  activeRole?: string;
  emailVerified?: boolean;
}

interface Session { user: User; accessToken: string; refreshToken: string }

function saveSession(data: Session): User {
  tokens.set(data.accessToken, data.refreshToken);
  return data.user;
}

/** Google sign-in: send the ID token from Google's button. */
export async function loginWithGoogle(googleToken: string): Promise<User> {
  const res = await api<{ data: Session }>('POST', '/api/auth/google/verify', { auth: false, body: { googleToken } });
  return saveSession(res.data);
}

// ── Email code sign-in (no password) ─────────────────────────────────────────
// Existing customers: email → code. New customers: email → name + phone → code.

export interface CodeStart { email: string; isNewCustomer: boolean; codeSent: boolean }

export async function startEmailCode(input: {
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
}): Promise<CodeStart> {
  const res = await api<{ data: CodeStart }>('POST', '/api/auth/email-code/start', {
    auth: false,
    body: {
      email: input.email.trim().toLowerCase(),
      ...(input.firstName && { firstName: input.firstName.trim() }),
      ...(input.lastName && { lastName: input.lastName.trim() }),
      ...(input.phone && { phone: input.phone.replace(/\s+/g, '') }),
    },
  });
  return res.data;
}

export async function verifyEmailCode(email: string, otp: string): Promise<User> {
  const res = await api<{ data: Session }>('POST', '/api/auth/email-code/verify', {
    auth: false,
    body: { email: email.trim().toLowerCase(), otp: otp.trim() },
  });
  return saveSession(res.data);
}

/** Add or change the phone number (customers who signed up with Google have none). */
export async function updatePhone(phone: string): Promise<void> {
  await api('PATCH', '/api/users/phone', { body: { phone: phone.replace(/\s+/g, '') } });
}

export async function getProfile(): Promise<User> {
  const res = await api<{ data: any }>('GET', '/api/users/profile');
  const u = res.data?.user ?? res.data;
  return {
    id: u.id,
    email: u.email,
    firstName: u.firstName ?? u.first_name ?? null,
    lastName: u.lastName ?? u.last_name ?? null,
    phone: u.phone ?? null,
    avatarUrl: u.avatarUrl ?? u.avatar_url ?? null,
    roles: u.roles,
    activeRole: u.activeRole ?? u.active_role,
  };
}

export async function logout(): Promise<void> {
  const refreshToken = tokens.refresh;
  try {
    if (refreshToken) await api('POST', '/api/auth/logout', { body: { refreshToken } });
  } catch { /* signing out locally is what matters */ }
  tokens.clear();
}
