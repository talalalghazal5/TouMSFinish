// "use server";

// export interface SalesPoint {
//   value: number;
//   percentage: number;
// }

// export async function getSalesData(): Promise<SalesPoint[]> {
//   const res = await fetch("http://localhost:3000/api/sales", {
//     cache: "no-store",
//   });

//   if (!res.ok) {
//     return Array.from({ length: 10 }, (_, i) => ({
//       value: (i + 1) * 5000,
//       percentage: 20,
//     }));
//   }

//   return res.json();
// }


"use server";

export interface SalesPoint {
  value: number;
  percentage: number;
}

export async function getSalesData(month: string = "October"): Promise<SalesPoint[]> {
  const res = await fetch(
    `http://localhost:3000/api/sales?month=${month}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    return Array.from({ length: 10 }, (_, i) => ({
      value: (i + 1) * 5000,
      percentage: 20,
    }));
  }

  return res.json();
}