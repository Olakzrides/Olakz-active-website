"use client";
import * as React from "react";
import { io, Socket } from "socket.io-client";
import { config } from "@/lib/config";
import { tokens } from "@/lib/api/client";
import { getRideStatus, isActiveStatus, Ride } from "@/lib/api/ride";

/**
 * Live trip updates for one ride.
 *
 * Listens on the backend's Socket.IO connection (driver assigned, status
 * changes, driver location) and also checks the ride status every 10 seconds,
 * so the page stays right even if the live connection drops.
 */
export function useRideLive(rideId: string | null) {
  const [ride, setRide] = React.useState<Ride | null>(null);
  const [driverPos, setDriverPos] = React.useState<{ latitude: number; longitude: number; heading?: number } | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [noDrivers, setNoDrivers] = React.useState(false);

  const refresh = React.useCallback(async () => {
    if (!rideId) return;
    try {
      const r = await getRideStatus(rideId);
      setRide(r);
      setError(null);
      if (r.driver?.location) setDriverPos((p) => p ?? r.driver!.location!);
    } catch (e: any) {
      setError(e?.message ?? "Could not load this ride.");
    }
  }, [rideId]);

  // Status: load now, then every 10s while the ride is active
  const rideRef = React.useRef<Ride | null>(null);
  rideRef.current = ride;
  React.useEffect(() => {
    if (!rideId) return;
    refresh();
    const t = setInterval(() => {
      const current = rideRef.current;
      if (!current || isActiveStatus(current.status)) refresh();
    }, 10000);
    return () => clearInterval(t);
  }, [rideId, refresh]);

  // Live connection
  React.useEffect(() => {
    if (!rideId) return;
    const token = tokens.access;
    if (!token) return;

    const socket: Socket = io(config.socketUrl, {
      auth: { token },
      transports: ["websocket", "polling"],
      reconnectionAttempts: 10,
    });

    const mine = (data: any) => !data?.rideId || data.rideId === rideId;

    socket.on("ride:driver:assigned", (d) => mine(d) && refresh());
    socket.on("ride:status:updated", (d) => mine(d) && refresh());
    socket.on("ride:status:update", (d) => mine(d) && refresh());
    socket.on("ride:cancelled", (d) => mine(d) && refresh());
    socket.on("ride:driver:cancelled", (d) => mine(d) && refresh());
    socket.on("ride:no_drivers_available", (d) => {
      if (!mine(d)) return;
      setNoDrivers(true);
      refresh();
    });
    socket.on("driver:location:updated", (d) => {
      if (!mine(d)) return;
      const lat = Number(d?.latitude);
      const lng = Number(d?.longitude);
      if (Number.isFinite(lat) && Number.isFinite(lng)) {
        setDriverPos({ latitude: lat, longitude: lng, heading: d?.heading });
      }
    });

    return () => {
      socket.removeAllListeners();
      socket.disconnect();
    };
  }, [rideId, refresh]);

  return { ride, driverPos, error, noDrivers, refresh };
}
