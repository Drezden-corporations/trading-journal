"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

type Trade = {
  trade_date: string;
  pnl: number;
};

export default function MonthlyChart({
  trades,
}: {
  trades: Trade[];
}) {
  const monthlyData: Record<string, number> = {};

  trades.forEach((trade) => {
    const month = new Date(trade.trade_date).toLocaleString("en-US", {
      month: "short",
      year: "2-digit",
    });

    monthlyData[month] =
      (monthlyData[month] || 0) + Number(trade.pnl);
  });

  const data = Object.entries(monthlyData).map(([month, pnl]) => ({
    month,
    pnl,
  }));

  return (
    <div className="bg-gray-900 rounded-xl p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6">
        Monthly Performance
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="#333" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="pnl" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}