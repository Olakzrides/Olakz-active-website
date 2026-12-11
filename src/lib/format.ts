/** ₦12,500 — whole naira, as riders see prices in the app. */
export function naira(amount: number | null | undefined, currency = "NGN"): string {
  const n = Number(amount ?? 0);
  if (currency !== "NGN") return `${currency} ${n.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`;
  return `₦${Math.round(n).toLocaleString("en-NG")}`;
}

export function dateTime(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" });
}

const STATUS_TEXT: Record<string, string> = {
  searching: "Finding a driver",
  driver_assigned: "Driver on the way",
  accepted: "Driver on the way",
  arrived: "Driver has arrived",
  in_progress: "On the trip",
  completed: "Completed",
  cancelled: "Cancelled",
  scheduled: "Scheduled",
};

export function statusText(status: string | null | undefined): string {
  return STATUS_TEXT[status ?? ""] ?? (status ? status.replace(/_/g, " ") : "");
}
