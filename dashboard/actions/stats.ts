"use server";

export interface StatsData {
  totalBookings: number;
  pendingRequests: number;
  cancelledBookings: number;
}

export async function getStats(): Promise<StatsData> {
  const res = await fetch("http://localhost:3000/api/stats", {
    cache: "no-store",
  });

  if (!res.ok) {
    return { totalBookings: 0, pendingRequests: 0, cancelledBookings: 0 };
  }

  return res.json();
}