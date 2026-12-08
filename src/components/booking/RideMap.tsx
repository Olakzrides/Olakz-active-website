"use client";
import * as React from "react";
import { APIProvider, Map, Marker, useMap } from "@vis.gl/react-google-maps";
import { config } from "@/lib/config";

type Pt = { latitude: number; longitude: number };

const LAGOS = { lat: 6.5244, lng: 3.3792 };

function dot(color: string, label: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="12" fill="${color}" stroke="white" stroke-width="4"/><text x="17" y="21.5" font-size="12" font-family="Arial" font-weight="bold" fill="white" text-anchor="middle">${label}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const ICONS = {
  pickup: dot("#0879ff", "A"),
  dropoff: dot("#111827", "B"),
  stop: dot("#6B7280", "•"),
  driver: dot("#16A34A", "D"),
};

/** Zoom the map to show every point; follow the driver lightly once moving. */
function FitBounds({ points }: { points: Pt[] }) {
  const map = useMap();
  const key = points.map((p) => `${p.latitude.toFixed(4)},${p.longitude.toFixed(4)}`).join("|");
  React.useEffect(() => {
    if (!map || points.length === 0 || typeof google === "undefined") return;
    if (points.length === 1) {
      map.panTo({ lat: points[0]!.latitude, lng: points[0]!.longitude });
      map.setZoom(15);
      return;
    }
    const b = new google.maps.LatLngBounds();
    points.forEach((p) => b.extend({ lat: p.latitude, lng: p.longitude }));
    map.fitBounds(b, 64);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, key]);
  return null;
}

/** A straight guide line from pickup through stops to drop-off. */
function RouteLine({ points }: { points: Pt[] }) {
  const map = useMap();
  React.useEffect(() => {
    if (!map || points.length < 2 || typeof google === "undefined") return;
    const line = new google.maps.Polyline({
      map,
      path: points.map((p) => ({ lat: p.latitude, lng: p.longitude })),
      strokeColor: "#0879ff",
      strokeOpacity: 0,
      icons: [{ icon: { path: "M 0,-1 0,1", strokeOpacity: 0.8, scale: 3 }, offset: "0", repeat: "14px" }],
    });
    return () => line.setMap(null);
  }, [map, points]);
  return null;
}

export function RideMap({
  pickup,
  dropoff,
  stops = [],
  driver,
  className = "",
}: {
  pickup?: Pt | null;
  dropoff?: Pt | null;
  stops?: Pt[];
  driver?: Pt | null;
  className?: string;
}) {
  const route = React.useMemo(
    () => [pickup, ...stops, dropoff].filter(Boolean) as Pt[],
    [pickup, dropoff, stops],
  );
  const all = React.useMemo(() => (driver ? [...route, driver] : route), [route, driver]);

  if (!config.googleMapsKey) {
    return (
      <div className={`flex items-center justify-center bg-[#EEF4FF] text-center text-sm text-gray-600 p-6 ${className}`}>
        The map isn&apos;t set up yet (missing Google Maps key). You can still book a ride.
      </div>
    );
  }

  return (
    <div className={className}>
      <APIProvider apiKey={config.googleMapsKey}>
        <Map
          defaultCenter={LAGOS}
          defaultZoom={12}
          gestureHandling="greedy"
          disableDefaultUI
          zoomControl
          style={{ width: "100%", height: "100%" }}
        >
          {pickup && <Marker position={{ lat: pickup.latitude, lng: pickup.longitude }} icon={ICONS.pickup} title="Pickup" />}
          {stops.map((s, i) => (
            <Marker key={i} position={{ lat: s.latitude, lng: s.longitude }} icon={ICONS.stop} title={`Stop ${i + 1}`} />
          ))}
          {dropoff && <Marker position={{ lat: dropoff.latitude, lng: dropoff.longitude }} icon={ICONS.dropoff} title="Destination" />}
          {driver && <Marker position={{ lat: driver.latitude, lng: driver.longitude }} icon={ICONS.driver} title="Your driver" />}
          <RouteLine points={route} />
          <FitBounds points={all} />
        </Map>
      </APIProvider>
    </div>
  );
}
