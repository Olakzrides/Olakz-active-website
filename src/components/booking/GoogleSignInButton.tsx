"use client";
import * as React from "react";
import { config } from "@/lib/config";

declare global {
  interface Window { google?: any }
}

let scriptPromise: Promise<void> | null = null;
function loadGoogleScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.google?.accounts?.id) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.defer = true;
      s.onload = () => resolve();
      s.onerror = () => { scriptPromise = null; reject(new Error("Couldn't load Google sign-in.")); };
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

/**
 * "Continue with Google" button (Google Identity Services). Gives the ID token
 * to onToken; the backend checks it. Hidden when no Google client ID is set.
 */
export function GoogleSignInButton({ onToken, onError }: { onToken: (idToken: string) => void; onError?: (msg: string) => void }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const cb = React.useRef(onToken);
  cb.current = onToken;

  React.useEffect(() => {
    if (!config.googleClientId) return;
    let cancelled = false;
    loadGoogleScript()
      .then(() => {
        if (cancelled || !ref.current || !window.google?.accounts?.id) return;
        window.google.accounts.id.initialize({
          client_id: config.googleClientId,
          callback: (resp: { credential?: string }) => {
            if (resp.credential) cb.current(resp.credential);
            else onError?.("Google sign-in was cancelled.");
          },
          ux_mode: "popup",
        });
        window.google.accounts.id.renderButton(ref.current, {
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "rectangular",
          width: ref.current.offsetWidth || 320,
        });
      })
      .catch((e) => onError?.(e.message));
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!config.googleClientId) return null;
  return <div ref={ref} className="flex w-full justify-center" />;
}
