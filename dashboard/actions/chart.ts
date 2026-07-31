"use server";

export interface ChartDataPoint {
  month: string;
  tours: number;
  hotels: number;
  flights: number;
  cars: number;
}

export async function getChartData(): Promise<ChartDataPoint[]> {
  const res = await fetch("http://localhost:3000/api/chart", {
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  return res.json();
}