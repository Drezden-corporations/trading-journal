"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

type Trade = {
  trade_date: string;
  pnl: number;
};

export default function EquityChart({
  trades,
}: {
  trades: Trade[];
}) {
  let equity = 0;

  const data = trades.map((trade) => {
    equity += Number(trade.pnl);

    return {
      date: new Date(trade.trade_date).toLocaleDateString(),
      equity,
    };
  });

  return (
    <div className="bg-gray-900 rounded-xl p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6">
        Equity Curve
      </h2>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="#333" />

            <XAxis dataKey="date" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="equity"
              stroke="#22c55e"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}