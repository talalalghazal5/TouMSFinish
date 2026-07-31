// import { NextResponse } from "next/server";
// import { cookies } from "next/headers";

// const LARAVEL = "http://127.0.0.1:8000/api";

// async function getToken(): Promise<string> {
//   const cookieStore = await cookies();
//   const token = cookieStore.get("laravel_token")?.value;

//   if (!token) {
//     // لو ما في token اعمل login تلقائي
//     const form = new FormData();
//     form.append("email", "dohaalarbeed4@gmail.com");
//     form.append("password", "20042004");

//     const res = await fetch(`${LARAVEL}/login`, {
//       method: "POST",
//       headers: { Accept: "application/json" },
//       body: form,
//       cache: "no-store",
//     });

//     const data = await res.json();
//     return data["Token:"] ?? data.token ?? "";
//   }

//   return token;
// }

// export async function GET() {
//   try {
//     const token = await getToken();
//     const headers = {
//       Accept: "application/json",
//       Authorization: `Bearer ${token}`,
//     };

//     const [bookingsRes, toursRes] = await Promise.allSettled([
//       fetch(`${LARAVEL}/booking/flights`, { headers, cache: "no-store" }),
//       fetch(`${LARAVEL}/t/fa`, { headers, cache: "no-store" }),
//     ]);

//     let totalBookings = 0;
//     let pendingRequests = 0;
//     let cancelledBookings = 0;

//     for (const result of [bookingsRes, toursRes]) {
//       if (result.status === "fulfilled" && result.value.ok) {
//         const json = await result.value.json();
//         const items = Array.isArray(json)
//           ? json
//           : Array.isArray(json.data)
//           ? json.data
//           : json.data
//           ? [json.data]
//           : [];

//         totalBookings += items.length;
//         pendingRequests += items.filter(
//           (b: { bookingStatus?: string; status?: string }) =>
//             b.bookingStatus === "pending" || b.status === "pending"
//         ).length;
//         cancelledBookings += items.filter(
//           (b: { bookingStatus?: string; status?: string }) =>
//             b.bookingStatus === "cancelled" || b.status === "cancelled"
//         ).length;
//       }
//     }

//     return NextResponse.json({
//       totalBookings,
//       pendingRequests,
//       cancelledBookings,
//     });
//   } catch (error) {
//     console.error("Stats error:", error);
//     return NextResponse.json(
//       { totalBookings: 0, pendingRequests: 0, cancelledBookings: 0 },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const LARAVEL = "http://127.0.0.1:8000/api";

async function getToken(): Promise<string> {
  const cookieStore = await cookies();
  const token = cookieStore.get("laravel_token")?.value;
  if (!token) {
    const form = new FormData();
    form.append("email", "dohaalarbeed4@gmail.com");
    form.append("password", "20042004");
    const res = await fetch(`${LARAVEL}/login`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: form,
      cache: "no-store",
    });
    const data = await res.json();
    return data["Token:"] ?? data.token ?? "";
  }
  return token;
}

export async function GET() {
  try {
    const token = await getToken();
    const headers = {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    };

    const res = await fetch(`${LARAVEL}/offerg`, {
      headers,
      cache: "no-store",
    });

    const json = await res.json();
    const items = Array.isArray(json)
      ? json
      : Array.isArray(json.data)
      ? json.data
      : [];

    const now = new Date();
    const total = items.length;

    // pending = offers اللي startDate تاعها بالمستقبل
    const pending = items.filter((o: { startDate?: string }) => {
      if (!o.startDate) return false;
      return new Date(o.startDate) > now;
    }).length;

    // cancelled = offers اللي endDate تاعها بالماضي
    const cancelled = items.filter((o: { endDate?: string }) => {
      if (!o.endDate) return false;
      return new Date(o.endDate) < now;
    }).length;

    return NextResponse.json({
      totalBookings: total,
      pendingRequests: pending,
      cancelledBookings: cancelled,
    });
  } catch (error) {
    return NextResponse.json(
      { totalBookings: 0, pendingRequests: 0, cancelledBookings: 0 },
      { status: 500 }
    );
  }
}