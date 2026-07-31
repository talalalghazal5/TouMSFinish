// // import { NextResponse } from "next/server";
// // import { cookies } from "next/headers";

// // const LARAVEL = "http://127.0.0.1:8000/api";

// // async function getToken(): Promise<string> {
// //   const cookieStore = await cookies();
// //   const token = cookieStore.get("laravel_token")?.value;

// //   if (!token) {
// //     const form = new FormData();
// //     form.append("email", "dohaalarbeed4@gmail.com");
// //     form.append("password", "20042004");
// //     const res = await fetch(`${LARAVEL}/login`, {
// //       method: "POST",
// //       headers: { Accept: "application/json" },
// //       body: form,
// //       cache: "no-store",
// //     });
// //     const data = await res.json();
// //     return data["Token:"] ?? data.token ?? "";
// //   }

// //   return token;
// // }

// // export async function GET() {
// //   try {
// //     const token = await getToken();
// //     const headers = {
// //       Accept: "application/json",
// //       Authorization: `Bearer ${token}`,
// //     };

// //     const res = await fetch(`${LARAVEL}/t/fa`, {
// //       headers,
// //       cache: "no-store",
// //     });

// //     if (!res.ok) {
// //       return NextResponse.json(
// //         Array.from({ length: 10 }, (_, i) => ({
// //           value: (i + 1) * 5000,
// //           percentage: Math.floor(Math.random() * 60) + 20,
// //         }))
// //       );
// //     }

// //     const json = await res.json();
// //     const items = Array.isArray(json)
// //       ? json
// //       : Array.isArray(json.data)
// //       ? json.data
// //       : json.data
// //       ? [json.data]
// //       : [];

// //     if (items.length === 0) {
// //       return NextResponse.json(
// //         Array.from({ length: 10 }, (_, i) => ({
// //           value: (i + 1) * 5000,
// //           percentage: Math.floor(Math.random() * 60) + 20,
// //         }))
// //       );
// //     }

// //     const maxPrice = Math.max(
// //       ...items.map((i: { tourPrice?: string }) =>
// //         parseFloat(i.tourPrice ?? "0")
// //       ),
// //       1
// //     );

// //     const salesData = items.map(
// //       (item: { tourPrice?: string }, i: number) => ({
// //         value: (i + 1) * 5000,
// //         percentage: Math.min(
// //           Math.round((parseFloat(item.tourPrice ?? "0") / maxPrice) * 100),
// //           100
// //         ),
// //       })
// //     );

// //     return NextResponse.json(salesData);
// //   } catch (error) {
// //     console.error("Sales error:", error);
// //     return NextResponse.json(
// //       Array.from({ length: 10 }, (_, i) => ({
// //         value: (i + 1) * 5000,
// //         percentage: 20,
// //       }))
// //     );
// //   }
// // }

// import { NextResponse } from "next/server";
// import { cookies } from "next/headers";

// const LARAVEL = "http://127.0.0.1:8000/api";

// async function getToken(): Promise<string> {
//   const cookieStore = await cookies();
//   const token = cookieStore.get("laravel_token")?.value;
//   if (!token) {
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

//     const res = await fetch(`${LARAVEL}/offerg`, {
//       headers,
//       cache: "no-store",
//     });

//     const json = await res.json();
//     const items = Array.isArray(json)
//       ? json
//       : Array.isArray(json.data)
//       ? json.data
//       : [];

//     if (items.length === 0) {
//       return NextResponse.json(
//         Array.from({ length: 10 }, (_, i) => ({
//           value: (i + 1) * 5000,
//           percentage: Math.floor(Math.random() * 60) + 20,
//         }))
//       );
//     }

//     // نبني chart data من الـ discountParcentage
//     const salesData = Array.from({ length: 10 }, (_, i) => {
//       const item = items[i % items.length];
//       const discount = parseFloat(
//         String(item?.discountParcentage ?? "0").replace("%", "")
//       );
//       return {
//         value: (i + 1) * 5000,
//         percentage: Math.min(Math.round(discount * 4), 100) || 
//           Math.floor(Math.random() * 40) + 30,
//       };
//     });

//     return NextResponse.json(salesData);
//   } catch (error) {
//     return NextResponse.json(
//       Array.from({ length: 10 }, (_, i) => ({
//         value: (i + 1) * 5000,
//         percentage: 20,
//       }))
//     );
//   }
// }

import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const LARAVEL = "http://127.0.0.1:8000/api";

const MONTHS: Record<string, number> = {
  January: 1, February: 2, March: 3, April: 4,
  May: 5, June: 6, July: 7, August: 8,
  September: 9, October: 10, November: 11, December: 12,
};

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

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const month = searchParams.get("month") ?? "October";
    const monthNumber = MONTHS[month] ?? 10;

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
    const allItems = Array.isArray(json)
      ? json
      : Array.isArray(json.data)
      ? json.data
      : [];

    // فلترة الـ offers حسب الشهر المختار
    const filtered = allItems.filter((o: { startDate?: string }) => {
      if (!o.startDate) return false;
      const d = new Date(o.startDate);
      return d.getMonth() + 1 === monthNumber;
    });

    // لو ما في offers بهاد الشهر
    if (filtered.length === 0) {
      return NextResponse.json(
        Array.from({ length: 10 }, (_, i) => ({
          value: (i + 1) * 5000,
          percentage: 0,
        }))
      );
    }

    // نبني الـ chart data من الـ discount
    const salesData = Array.from({ length: 10 }, (_, i) => {
      const item = filtered[i % filtered.length];
      const discount = parseFloat(
        String(item?.discountParcentage ?? "0").replace("%", "").trim()
      );
      return {
        value: (i + 1) * 5000,
        percentage: Math.min(discount, 100) || 20,
      };
    });

    return NextResponse.json(salesData);
  } catch (error) {
    console.error("Sales error:", error);
    return NextResponse.json(
      Array.from({ length: 10 }, (_, i) => ({
        value: (i + 1) * 5000,
        percentage: 20,
      }))
    );
  }
}