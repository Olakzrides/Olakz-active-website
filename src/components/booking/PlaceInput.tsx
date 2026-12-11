"use client";
import * as React from "react";
import { MapPin, Loader2, X, LocateFixed } from "lucide-react";
import { searchPlaces, placeDetails, reverseGeocode, Place, PlaceSuggestion } from "@/lib/api/ride";

function newSessionToken() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/**
 * Address box with Google suggestions (through the backend).
 * Pick a suggestion to get its exact location. Optional "use my location".
 */
export function PlaceInput({
  label,
  placeholder,
  value,
  onChange,
  near,
  allowCurrentLocation = false,
  dotColor = "#0879ff",
  autoFocus = false,
}: {
  label: string;
  placeholder: string;
  value: Place | null;
  onChange: (p: Place | null) => void;
  near?: { latitude: number; longitude: number } | null;
  allowCurrentLocation?: boolean;
  dotColor?: string;
  autoFocus?: boolean;
}) {
  const [text, setText] = React.useState(value?.address ?? "");
  const [items, setItems] = React.useState<PlaceSuggestion[]>([]);
  const [open, setOpen] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const session = React.useRef(newSessionToken());
  const id = React.useId();

  React.useEffect(() => { setText(value?.address ?? ""); }, [value?.address]);

  // Search as the rider types (waits 300 ms after the last key)
  React.useEffect(() => {
    if (!open || text.trim().length < 2 || text === value?.address) { setItems([]); return; }
    let active = true;
    const t = setTimeout(async () => {
      setBusy(true);
      try {
        const res = await searchPlaces(text, near ?? undefined, session.current);
        if (active) { setItems(res); setError(null); }
      } catch (e: any) {
        if (active) setError(e?.message ?? "Couldn't search right now.");
      } finally {
        if (active) setBusy(false);
      }
    }, 300);
    return () => { active = false; clearTimeout(t); };
  }, [text, open, near, value?.address]);

  const pick = async (s: PlaceSuggestion) => {
    setOpen(false);
    setItems([]);
    setText(s.description);
    setBusy(true);
    try {
      const p = await placeDetails(s.placeId, session.current);
      onChange({ ...p, address: p.address || s.description });
      session.current = newSessionToken();
    } catch (e: any) {
      setError(e?.message ?? "Couldn't get that location. Try another address.");
      onChange(null);
    } finally {
      setBusy(false);
    }
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) { setError("Your browser can't share your location."); return; }
    setBusy(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const address = await reverseGeocode(latitude, longitude);
          onChange({ latitude, longitude, address });
        } catch {
          onChange({ latitude, longitude, address: "Current location" });
        } finally {
          setBusy(false);
        }
      },
      () => {
        setBusy(false);
        setError("Location access was blocked. Type your address instead.");
      },
      { enableHighAccuracy: true, timeout: 15000 },
    );
  };

  return (
    <div className="relative">
      <label htmlFor={id} className="block text-xs font-semibold text-gray-500 mb-1">{label}</label>
      <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 focus-within:border-mainBlue focus-within:ring-2 focus-within:ring-mainBlue/20">
        <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: dotColor }} />
        <input
          id={id}
          className="h-11 w-full min-w-0 bg-transparent text-sm outline-none"
          placeholder={placeholder}
          value={text}
          autoFocus={autoFocus}
          autoComplete="off"
          role="combobox"
          aria-expanded={open && items.length > 0}
          aria-controls={`${id}-list`}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onChange={(e) => {
            setText(e.target.value);
            setOpen(true);
            if (value) onChange(null);
          }}
        />
        {busy && <Loader2 className="h-4 w-4 animate-spin text-gray-400" aria-label="Searching" />}
        {!busy && text && (
          <button type="button" aria-label={`Clear ${label}`} className="text-gray-400 hover:text-gray-600" onClick={() => { setText(""); onChange(null); }}>
            <X className="h-4 w-4" />
          </button>
        )}
        {allowCurrentLocation && (
          <button type="button" onClick={useMyLocation} title="Use my location" aria-label="Use my location" className="text-mainBlue hover:opacity-80">
            <LocateFixed className="h-4 w-4" />
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      {open && items.length > 0 && (
        <ul id={`${id}-list`} role="listbox" className="absolute z-30 mt-1 max-h-72 w-full overflow-auto rounded-lg border border-gray-100 bg-white py-1 shadow-xl">
          {items.map((s) => (
            <li key={s.placeId} role="option" aria-selected={false}>
              <button
                type="button"
                className="flex w-full items-start gap-2 px-3 py-2 text-left hover:bg-gray-50"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(s)}
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-gray-900">{s.main}</span>
                  {s.secondary && <span className="block truncate text-xs text-gray-500">{s.secondary}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
