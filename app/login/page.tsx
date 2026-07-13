"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function Dashboard() {
  const [trades, setTrades] = useState<any[]>([]);

  useEffect(() => {
    loadTrades();
  }, []);

  async function loadTrades() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("trades")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error) {
      setTrades(data || []);
    }
  }

  async function deleteTrade(id: string) {
    if (!confirm("Delete this trade?")) return;

    const { error } = await supabase
      .from("trades")
      .delete()
      .eq("id", id);

    if (!error) {
      loadTrades();
    }
  }

  const totalTrades = trades.length;

  const totalPnL = trades.reduce(
    (sum, trade) => sum + Number(trade.pnl),
    0
  );

  const winningTrades = trades.filter(
    (trade) => Number(trade.pnl) > 0
  ).length;

  const winRate =
    totalTrades === 0
      ? 0
      : ((winningTrades / totalTrades) * 100).toFixed(1);

  const averagePnL =
    totalTrades === 0
      ? 0
      : (totalPnL / totalTrades).toFixed(2);

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">

      <div className="flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold">
          Trading Dashboard
        </h1>

        <Link
          href="/add-trade"
          className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg"
        >
          + Add Trade
        </Link>
      </div>

      <div className="grid md:grid-cols-4 gap-5 mb-10">

        <div className="bg-gray-900 p-5 rounded-xl">
          <p className="text-gray-400">Total Trades</p>
          <h2 className="text-3xl font-bold">
            {totalTrades}
          </h2>
        </div>

        <div className="bg-gray-900 p-5 rounded-xl">
          <p className="text-gray-400">Win Rate</p>
          <h2 className="text-3xl font-bold">
            {winRate}%
          </h2>
        </div>

        <div className="bg-gray-900 p-5 rounded-xl">
          <p className="text-gray-400">Total P&L</p>
          <h2
            className={`text-3xl font-bold ${
              totalPnL >= 0
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {totalPnL}
          </h2>
        </div>

        <div className="bg-gray-900 p-5 rounded-xl">
          <p className="text-gray-400">Average P&L</p>
          <h2 className="text-3xl font-bold">
            {averagePnL}
          </h2>
        </div>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full bg-gray-900 rounded-xl overflow-hidden">

          <thead className="bg-gray-800">

            <tr>

              <th className="text-left p-4">Pair</th>
              <th className="text-left p-4">Direction</th>
              <th className="text-left p-4">Entry</th>
              <th className="text-left p-4">Exit</th>
              <th className="text-left p-4">P&L</th>
              <th className="text-left p-4">Actions</th>

            </tr>

          </thead>

          <tbody>

            {trades.map((trade) => (

              <tr
                key={trade.id}
                className="border-t border-gray-800"
              >

                <td className="p-4">{trade.pair}</td>

                <td className="p-4">
                  {trade.direction}
                </td>

                <td className="p-4">
                  {trade.entry}
                </td>

                <td className="p-4">
                  {trade.exit}
                </td>

                <td
                  className={`p-4 font-bold ${
                    trade.pnl >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {trade.pnl}
                </td>

                <td className="p-4">

                  <button
                    onClick={() =>
                      deleteTrade(trade.id)
                    }
                    className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </main>
  );
}