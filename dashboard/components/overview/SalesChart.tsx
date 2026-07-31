// // "use client";

// // import { useState } from "react";
// // import {
// //   AreaChart,
// //   Area,
// //   XAxis,
// //   YAxis,
// //   CartesianGrid,
// //   Tooltip,
// //   ResponsiveContainer,
// // } from "recharts";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import {
// //   Select,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from "@/components/ui/select";
// // import { Skeleton } from "@/components/ui/skeleton";
// // import { useSalesData } from "@/hooks/useSalesData";

// // const MONTHS = ["September", "October", "November"];

// // export function SalesChart() {
// //   const [selectedMonth, setSelectedMonth] = useState("October");
// //   const { data, loading } = useSalesData(selectedMonth);

// //   const chartData = data.map((d) => ({
// //     label: `${d.value / 1000}K`,
// //     value: d.percentage,
// //   }));

// //   return (
// //     <Card className="border border-gray-100 shadow-sm">
// //       <CardHeader className="flex flex-row items-center justify-between pb-2">
// //         <CardTitle className="text-base font-semibold text-gray-800">
// //           Sales Details
// //         </CardTitle>
// //         <Select value={selectedMonth} onValueChange={setSelectedMonth}>
// //           <SelectTrigger className="w-36 text-sm border-gray-200">
// //             <SelectValue placeholder="Month" />
// //           </SelectTrigger>
// //           <SelectContent>
// //             {MONTHS.map((m) => (
// //               <SelectItem key={m} value={m}>
// //                 {m}
// //               </SelectItem>
// //             ))}
// //           </SelectContent>
// //         </Select>
// //       </CardHeader>
// //       <CardContent className="pt-2">
// //         {loading ? (
// //           <Skeleton className="h-64 w-full rounded-lg" />
// //         ) : (
// //           <ResponsiveContainer width="100%" height={280}>
// //             <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
// //               <defs>
// //                 <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
// //                   <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
// //                   <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
// //                 </linearGradient>
// //               </defs>
// //               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
// //               <XAxis
// //                 dataKey="label"
// //                 tick={{ fontSize: 11, fill: "#9ca3af" }}
// //                 axisLine={false}
// //                 tickLine={false}
// //               />
// //               <YAxis
// //                 tickFormatter={(v) => `${v}%`}
// //                 tick={{ fontSize: 11, fill: "#9ca3af" }}
// //                 axisLine={false}
// //                 tickLine={false}
// //                 domain={[0, 100]}
// //                 ticks={[20, 40, 60, 80, 100]}
// //               />
// //               <Tooltip
// // formatter={(v) => [`${v ?? 0}%`, "Sales"]}        
// //         contentStyle={{
// //                   borderRadius: "8px",
// //                   border: "1px solid #e5e7eb",
// //                   fontSize: "12px",
// //                   boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
// //                 }}
// //               />
// //               <Area
// //                 type="monotone"
// //                 dataKey="value"
// //                 stroke="#3b82f6"
// //                 strokeWidth={2}
// //                 fill="url(#salesGradient)"
// //                 dot={{ r: 3, fill: "#3b82f6", strokeWidth: 0 }}
// //                 activeDot={{ r: 5, fill: "#3b82f6" }}
// //               />
// //             </AreaChart>
// //           </ResponsiveContainer>
// //         )}
// //       </CardContent>
// //     </Card>
// //   );
// // }

// "use client";

// import { useState } from "react";
// import {
//   AreaChart,
//   Area,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
// } from "recharts";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import type { SalesPoint } from "@/actions/sales";

// const MONTHS = ["September", "October", "November"];

// interface SalesChartProps {
//   initialData: SalesPoint[];
// }

// export function SalesChart({ initialData }: SalesChartProps) {
//   const [selectedMonth, setSelectedMonth] = useState("October");

//   const chartData = initialData.map((d) => ({
//     label: `${d.value / 1000}K`,
//     value: d.percentage,
//   }));

//   return (
//     <Card className="border border-gray-100 shadow-sm">
//       <CardHeader className="flex flex-row items-center justify-between pb-2">
//         <CardTitle className="text-base font-semibold text-gray-800">
//           Sales Details
//         </CardTitle>
//         <Select value={selectedMonth} onValueChange={setSelectedMonth}>
//           <SelectTrigger className="w-36 text-sm border-gray-200">
//             <SelectValue placeholder="Month" />
//           </SelectTrigger>
//           <SelectContent>
//             {MONTHS.map((m) => (
//               <SelectItem key={m} value={m}>
//                 {m}
//               </SelectItem>
//             ))}
//           </SelectContent>
//         </Select>
//       </CardHeader>
//       <CardContent className="pt-2">
//         <ResponsiveContainer width="100%" height={280}>
//           <AreaChart
//             data={chartData}
//             margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
//           >
//             <defs>
//               <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
//                 <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
//                 <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
//               </linearGradient>
//             </defs>
//             <CartesianGrid
//               strokeDasharray="3 3"
//               stroke="#f0f0f0"
//               vertical={false}
//             />
//             <XAxis
//               dataKey="label"
//               tick={{ fontSize: 11, fill: "#9ca3af" }}
//               axisLine={false}
//               tickLine={false}
//             />
//             <YAxis
//               tickFormatter={(v) => `${v}%`}
//               tick={{ fontSize: 11, fill: "#9ca3af" }}
//               axisLine={false}
//               tickLine={false}
//               domain={[0, 100]}
//               ticks={[20, 40, 60, 80, 100]}
//             />
//             <Tooltip
//               formatter={(v) => [`${v ?? 0}%`, "Sales"]}
//               contentStyle={{
//                 borderRadius: "8px",
//                 border: "1px solid #e5e7eb",
//                 fontSize: "12px",
//                 boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
//               }}
//             />
//             <Area
//               type="monotone"
//               dataKey="value"
//               stroke="#3b82f6"
//               strokeWidth={2}
//               fill="url(#salesGradient)"
//               dot={{ r: 3, fill: "#3b82f6", strokeWidth: 0 }}
//               activeDot={{ r: 5, fill: "#3b82f6" }}
//             />
//           </AreaChart>
//         </ResponsiveContainer>
//       </CardContent>
//     </Card>
//   );
// }


// "use client";

// import { useState, useTransition } from "react";
// import {
//   AreaChart, Area, XAxis, YAxis,
//   CartesianGrid, Tooltip, ResponsiveContainer,
// } from "recharts";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import {
//   Select, SelectContent, SelectItem,
//   SelectTrigger, SelectValue,
// } from "@/components/ui/select";
// import { Skeleton } from "@/components/ui/skeleton";
// import { getSalesData } from "@/actions/sales";
// import type { SalesPoint } from "@/actions/sales";

// const MONTHS = [
//   "January", "February", "March", "April",
//   "May", "June", "July", "August",
//   "September", "October", "November", "December",
// ];

// interface SalesChartProps {
//   initialData: SalesPoint[];
//   initialMonth?: string;
// }

// export function SalesChart({ initialData, initialMonth = "October" }: SalesChartProps) {
//   const [selectedMonth, setSelectedMonth] = useState(initialMonth);
//   const [data, setData] = useState<SalesPoint[]>(initialData);
//   const [isPending, startTransition] = useTransition();

//   function handleMonthChange(month: string) {
//     setSelectedMonth(month);
//     startTransition(async () => {
//       const newData = await getSalesData(month);
//       setData(newData);
//     });
//   }

//   const chartData = data.map((d) => ({
//     label: `${d.value / 1000}K`,
//     value: d.percentage,
//   }));

//   return (
//     <Card className="border border-gray-100 shadow-sm">
//       <CardHeader className="flex flex-row items-center justify-between pb-2">
//         <CardTitle className="text-base font-semibold text-gray-800">
//           Sales Details
//         </CardTitle>
//         <Select value={selectedMonth} onValueChange={handleMonthChange}>
//           <SelectTrigger className="w-36 text-sm border-gray-200">
//             <SelectValue placeholder="Month" />
//           </SelectTrigger>
//           <SelectContent>
//             {MONTHS.map((m) => (
//               <SelectItem key={m} value={m}>{m}</SelectItem>
//             ))}
//           </SelectContent>
//         </Select>
//       </CardHeader>
//       <CardContent className="pt-2">
//         {isPending ? (
//           <Skeleton className="h-64 w-full rounded-lg" />
//         ) : (
//           <ResponsiveContainer width="100%" height={280}>
//             <AreaChart
//               data={chartData}
//               margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
//             >
//               <defs>
//                 <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
//                   <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
//                 </linearGradient>
//               </defs>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
//               <XAxis
//                 dataKey="label"
//                 tick={{ fontSize: 11, fill: "#9ca3af" }}
//                 axisLine={false}
//                 tickLine={false}
//               />
//               <YAxis
//                 tickFormatter={(v) => `${v}%`}
//                 tick={{ fontSize: 11, fill: "#9ca3af" }}
//                 axisLine={false}
//                 tickLine={false}
//                 domain={[0, 100]}
//                 ticks={[20, 40, 60, 80, 100]}
//               />
//               <Tooltip
//                 formatter={(v) => [`${v ?? 0}%`, "Sales"]}
//                 contentStyle={{
//                   borderRadius: "8px",
//                   border: "1px solid #e5e7eb",
//                   fontSize: "12px",
//                   boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
//                 }}
//               />
//               <Area
//                 type="monotone"
//                 dataKey="value"
//                 stroke="#3b82f6"
//                 strokeWidth={2}
//                 fill="url(#salesGradient)"
//                 dot={{ r: 3, fill: "#3b82f6", strokeWidth: 0 }}
//                 activeDot={{ r: 5, fill: "#3b82f6" }}
//               />
//             </AreaChart>
//           </ResponsiveContainer>
//         )}
//       </CardContent>
//     </Card>
//   );
// }

"use client";

import {
  LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ChartDataPoint } from "@/actions/chart";

interface SalesChartProps {
  data: ChartDataPoint[];
}

const LINES = [
  { key: "tours",   color: "#3b82f6", label: "Tours"   },
  { key: "hotels",  color: "#10b981", label: "Hotels"  },
  { key: "flights", color: "#f59e0b", label: "Flights" },
  { key: "cars",    color: "#8b5cf6", label: "Cars"    },
];

export function SalesChart({ data }: SalesChartProps) {
  return (
    <Card className="border border-gray-100 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold text-gray-800">
          Monthly Bookings
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-2">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={data}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#f0f0f0"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                fontSize: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: "12px", paddingTop: "16px" }}
            />
            {LINES.map(({ key, color, label }) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                name={label}
                stroke={color}
                strokeWidth={2}
                dot={{ r: 3, fill: color, strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}