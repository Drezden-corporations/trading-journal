"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import EquityChart from "@/components/EquityChart";
import MonthlyChart from "@/components/MonthlyChart";

type Trade = {
  id: string;
  pair: string;
  direction: string;
  entry: number;
  exit: number;
  pnl: number;
  notes: string;
  image_url: string | null;
  trade_date: string;
  strategy: string | null;
  session: string | null;
  timeframe: string | null;
  risk_reward: number | null;
  risk_percent: number | null;
  emotion: string | null;
  created_at: string;
};

export default function Dashboard() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [search, setSearch] = useState("");
  const [directionFilter, setDirectionFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
      .order("trade_date", { ascending: true });

    if (error) {
      alert(error.message);
      return;
    }

    setTrades((data as Trade[]) || []);
  }

  async function deleteTrade(id: string) {
    if (!confirm("Delete this trade?")) return;

    const { error } = await supabase
      .from("trades")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    loadTrades();
  }

  const filteredTrades = trades.filter((trade) => {
    const matchesSearch = trade.pair
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDirection =
      directionFilter === "All" ||
      trade.direction === directionFilter;

    return matchesSearch && matchesDirection;
  });

  const totalTrades = filteredTrades.length;

  const totalPnL = filteredTrades.reduce(
    (sum, trade) => sum + Number(trade.pnl),
    0
  );

  const winningTrades = filteredTrades.filter(
    (trade) => Number(trade.pnl) > 0
  );

  const losingTrades = filteredTrades.filter(
    (trade) => Number(trade.pnl) < 0
  );

  const winRate =
    totalTrades === 0
      ? "0.0"
      : (
          (winningTrades.length / totalTrades) *
          100
        ).toFixed(1);

  const averageWin =
    winningTrades.length === 0
      ? "0.00"
      : (
          winningTrades.reduce(
            (sum, trade) => sum + Number(trade.pnl),
            0
          ) / winningTrades.length
        ).toFixed(2);

  const averageLoss =
    losingTrades.length === 0
      ? "0.00"
      : (
          losingTrades.reduce(
            (sum, trade) => sum + Number(trade.pnl),
            0
          ) / losingTrades.length
        ).toFixed(2);

  const biggestWinner =
    winningTrades.length === 0
      ? 0
      : Math.max(
          ...winningTrades.map((t) => Number(t.pnl))
        );

  const biggestLoser =
    losingTrades.length === 0
      ? 0
      : Math.min(
          ...losingTrades.map((t) => Number(t.pnl))
        );

  const profitFactor =
    Math.abs(
      losingTrades.reduce(
        (sum, trade) => sum + Number(trade.pnl),
        0
      )
    ) === 0
      ? "∞"
      : (
          winningTrades.reduce(
            (sum, trade) => sum + Number(trade.pnl),
            0
          ) /
          Math.abs(
            losingTrades.reduce(
              (sum, trade) => sum + Number(trade.pnl),
              0
            )
          )
        ).toFixed(2);

  return (
        <main className="min-h-screen bg-gray-950 text-white p-8">

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Trade Screenshot"
            className="max-h-[90vh] max-w-[90vw] rounded-xl"
          />
        </div>
      )}

      <div className="flex justify-between items-center mb-10">
        <h1 className="text-5xl font-bold">
          Trading Dashboard
        </h1>

        <Link
          href="/add-trade"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
        >
          + Add Trade
        </Link>
      </div>

      <EquityChart trades={filteredTrades} />

      <MonthlyChart trades={filteredTrades} />

      <div className="grid lg:grid-cols-3 xl:grid-cols-6 gap-5 mb-8">

        <div className="bg-gray-900 rounded-xl p-6">
          <p className="text-gray-400">Trades</p>
          <h2 className="text-3xl font-bold">{totalTrades}</h2>
        </div>

        <div className="bg-gray-900 rounded-xl p-6">
          <p className="text-gray-400">Win Rate</p>
          <h2 className="text-3xl font-bold text-green-400">
            {winRate}%
          </h2>
        </div>

        <div className="bg-gray-900 rounded-xl p-6">
          <p className="text-gray-400">Net Profit</p>
          <h2
            className={`text-3xl font-bold ${
              totalPnL >= 0
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            ${totalPnL.toFixed(2)}
          </h2>
        </div>

        <div className="bg-gray-900 rounded-xl p-6">
          <p className="text-gray-400">Average Win</p>
          <h2 className="text-3xl font-bold text-green-400">
            ${averageWin}
          </h2>
        </div>

        <div className="bg-gray-900 rounded-xl p-6">
          <p className="text-gray-400">Average Loss</p>
          <h2 className="text-3xl font-bold text-red-400">
            ${averageLoss}
          </h2>
        </div>

        <div className="bg-gray-900 rounded-xl p-6">
          <p className="text-gray-400">Profit Factor</p>
          <h2 className="text-3xl font-bold">
            {profitFactor}
          </h2>
        </div>

      </div>

      <div className="grid md:grid-cols-2 gap-5 mb-10">

        <div className="bg-gray-900 rounded-xl p-6">
          <p className="text-gray-400">Biggest Winner</p>
          <h2 className="text-4xl font-bold text-green-400">
            ${biggestWinner}
          </h2>
        </div>

        <div className="bg-gray-900 rounded-xl p-6">
          <p className="text-gray-400">Biggest Loser</p>
          <h2 className="text-4xl font-bold text-red-400">
            ${biggestLoser}
          </h2>
        </div>

      </div>

      <div className="bg-gray-900 rounded-xl p-6 mb-8 flex flex-col md:flex-row gap-4">

        <input
          placeholder="Search Pair..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-gray-800 rounded-lg p-3"
        />

        <select
          value={directionFilter}
          onChange={(e) => setDirectionFilter(e.target.value)}
          className="bg-gray-800 rounded-lg p-3"
        >
          <option value="All">All Trades</option>
          <option value="Buy">Buy</option>
          <option value="Sell">Sell</option>
        </select>

      </div>

      <div className="space-y-5">

        {filteredTrades.map((trade) => (

          <div
            key={trade.id}
            className="bg-gray-900 rounded-xl p-6"
          >

            <div className="flex flex-col lg:flex-row justify-between gap-6">

              <div className="flex-1">

                <h2 className="text-2xl font-bold mb-3">
                  {trade.pair}
                </h2>

                <div className="grid md:grid-cols-2 gap-2">

                  <p><strong>Date:</strong> {trade.trade_date}</p>
                  <p><strong>Direction:</strong> {trade.direction}</p>
                  <p><strong>Entry:</strong> {trade.entry}</p>
                  <p><strong>Exit:</strong> {trade.exit}</p>
                  <p><strong>Strategy:</strong> {trade.strategy || "-"}</p>
                  <p><strong>Session:</strong> {trade.session || "-"}</p>
                  <p><strong>Timeframe:</strong> {trade.timeframe || "-"}</p>
                  <p><strong>Emotion:</strong> {trade.emotion || "-"}</p>

                </div>

                <p
                  className={`font-bold text-xl mt-4 ${
                    trade.pnl >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  P&L: ${trade.pnl}
                </p>

                <p className="text-gray-400 mt-4">
                  {trade.notes}
                </p>

              </div>

              <div className="flex flex-col items-center gap-4">
                                {trade.image_url ? (
                  <img
                    src={trade.image_url}
                    alt="Trade Screenshot"
                    onClick={() => setSelectedImage(trade.image_url!)}
                    className="w-56 h-36 object-cover rounded-xl cursor-pointer hover:scale-105 transition"
                  />
                ) : (
                  <div className="w-56 h-36 rounded-xl bg-gray-800 flex items-center justify-center text-gray-500">
                    No Screenshot
                  </div>
                )}

                <div className="flex gap-3 flex-wrap">

  <Link
    href={`/trade/${trade.id}`}
    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold"
  >
    View
  </Link>

  <Link
    href={`/edit-trade/${trade.id}`}
    className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg font-semibold"
  >
    Edit
  </Link>

  <button
    onClick={() => deleteTrade(trade.id)}
    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
  >
    Delete
  </button>

</div>

                  
                </div>

              </div>

            </div>
          

        ))}

        {filteredTrades.length === 0 && (
          <div className="bg-gray-900 rounded-xl p-20 text-center text-gray-500">
            No trades found.
          </div>
        )}

      </div>

    </main>
  );
}