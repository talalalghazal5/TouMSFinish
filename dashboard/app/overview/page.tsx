// import { Users, RefreshCw, XCircle } from "lucide-react";
// import { StatCard } from "@/components/overview/StatCard";
// import { SalesChart } from "@/components/overview/SalesChart";
// import { getStats } from "@/actions/stats";
// import { getSalesData } from "@/actions/sales";

// export default async function OverviewPage() {
//   const [stats, salesData] = await Promise.all([
//     getStats(),
//     getSalesData(),
//   ]);

//   return (
//     <div className="space-y-6">
//       <h1 className="text-2xl font-bold text-gray-900">Overview</h1>

//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//         <StatCard
//           title="Total Bookings"
//           value={stats.totalBookings}
//           icon={<Users size={20} className="text-blue-500" />}
//           iconBg="bg-blue-50"
//         />
//         <StatCard
//           title="Pending Requests"
//           value={stats.pendingRequests}
//           icon={<RefreshCw size={20} className="text-emerald-500" />}
//           iconBg="bg-emerald-50"
//         />
//         <StatCard
//           title="Cancelled Bookings"
//           value={stats.cancelledBookings}
//           icon={<XCircle size={20} className="text-red-400" />}
//           iconBg="bg-red-50"
//         />
//       </div>

//       <SalesChart initialData={salesData} />
//     </div>
//   );
// }

import { Users, RefreshCw, XCircle } from "lucide-react";
import { StatCard } from "@/components/overview/StatCard";
import { SalesChart } from "@/components/overview/SalesChart";
import { getStats } from "@/actions/stats";
import { getChartData } from "@/actions/chart";

export default async function OverviewPage() {
  const [stats, chartData] = await Promise.all([
    getStats(),
    getChartData(),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Overview</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Bookings"
          value={stats.totalBookings}
          icon={<Users size={20} className="text-blue-500" />}
          iconBg="bg-blue-50"
        />
        <StatCard
          title="Pending Requests"
          value={stats.pendingRequests}
          icon={<RefreshCw size={20} className="text-emerald-500" />}
          iconBg="bg-emerald-50"
        />
        <StatCard
          title="Cancelled Bookings"
          value={stats.cancelledBookings}
          icon={<XCircle size={20} className="text-red-400" />}
          iconBg="bg-red-50"
        />
      </div>

      <SalesChart data={chartData} />
    </div>
  );
}