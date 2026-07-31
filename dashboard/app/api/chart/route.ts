import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const LARAVEL = "http://127.0.0.1:8000/api";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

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

function groupByMonth(
  items: { created_at?: string; bookingDate?: string }[]
): number[] {
  const counts = Array(12).fill(0);
  items.forEach((item) => {
    const dateStr = item.bookingDate ?? item.created_at;
    if (!dateStr) return;
    const month = new Date(dateStr).getMonth(); // 0-11
    counts[month]++;
  });
  return counts;
}

// Mock data للشهور اللي ما فيها بيانات حقيقية
function fillWithMock(real: number[], mockBase: number[]): number[] {
  return real.map((val, i) => (val > 0 ? val : mockBase[i]));
}

const MOCK_TOURS =   [3, 5, 2, 8, 6, 4, 10, 7, 3, 9, 5, 6];
const MOCK_HOTELS =  [2, 3, 4, 5, 3, 6,  8, 5, 4, 7, 4, 5];
const MOCK_FLIGHTS = [5, 4, 6, 3, 7, 8, 15, 9, 5, 8, 6, 7];
const MOCK_CARS =    [1, 2, 3, 2, 4, 3,  5, 4, 2, 6, 3, 4];

export async function GET() {
  try {
    const token = await getToken();
    const headers = {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    };

    const [toursRes, hotelsRes, flightsRes] = await Promise.allSettled([
      fetch(`${LARAVEL}/booking/flights`, { headers, cache: "no-store" }),
      fetch(`${LARAVEL}/t/fa`, { headers, cache: "no-store" }),
      fetch(`${LARAVEL}/booking/flights`, { headers, cache: "no-store" }),
    ]);

    // Tours
    let tourCounts = Array(12).fill(0);
    if (toursRes.status === "fulfilled" && toursRes.value.ok) {
      const json = await toursRes.value.json();
      const items = Array.isArray(json) ? json : json.data ?? [];
      tourCounts = groupByMonth(items);
    }

    // Hotels
    let hotelCounts = Array(12).fill(0);
    if (hotelsRes.status === "fulfilled" && hotelsRes.value.ok) {
      const json = await hotelsRes.value.json();
      const items = Array.isArray(json) ? json : json.data ?? [];
      hotelCounts = groupByMonth(items);
    }

    // Flights
    let flightCounts = Array(12).fill(0);
    if (flightsRes.status === "fulfilled" && flightsRes.value.ok) {
      const json = await flightsRes.value.json();
      const items = Array.isArray(json) ? json : json.data ?? [];
      flightCounts = groupByMonth(items);
    }

    // Cars mock فقط لأنو ما في endpoint
    const carCounts = Array(12).fill(0);

    // ادمج البيانات الحقيقية مع الـ mock
    const chartData = MONTHS.map((month, i) => ({
      month,
      tours: fillWithMock(tourCounts, MOCK_TOURS)[i],
      hotels: fillWithMock(hotelCounts, MOCK_HOTELS)[i],
      flights: fillWithMock(flightCounts, MOCK_FLIGHTS)[i],
      cars: fillWithMock(carCounts, MOCK_CARS)[i],
    }));

    return NextResponse.json(chartData);
  } catch (error) {
    console.error("Chart error:", error);
    // Fallback كامل بـ mock
    return NextResponse.json(
      MONTHS.map((month, i) => ({
        month,
        tours: MOCK_TOURS[i],
        hotels: MOCK_HOTELS[i],
        flights: MOCK_FLIGHTS[i],
        cars: MOCK_CARS[i],
      }))
    );
  }
}