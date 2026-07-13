"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useParams } from "next/navigation";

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
};

export default function TradePage() {
  const params = useParams();

  const [trade, setTrade] = useState<Trade | null>(
    null
  );

  useEffect(() => {
    loadTrade();
  }, []);

  async function loadTrade() {
    const { data, error } = await supabase
      .from("trades")
      .select("*")
      .eq("id", params.id)
      .single();

    if (error) {
      alert(error.message);
      return;
    }

    setTrade(data);
  }

  if (!trade)
    return (
      <main className="min-h-screen bg-gray-950 text-white flex justify-center items-center">
        Loading...
      </main>
    );

  return (
        <main className="min-h-screen bg-gray-950 text-white p-8">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          {trade.pair}
        </h1>

        <div className="grid lg:grid-cols-2 gap-8">

          <div className="bg-gray-900 rounded-2xl p-6">

            <h2 className="text-2xl font-bold mb-6">
              Trade Screenshot
            </h2>

            {trade.image_url ? (
              <img
                src={trade.image_url}
                alt="Trade Screenshot"
                className="rounded-xl w-full object-cover"
              />
            ) : (
              <div className="h-80 rounded-xl bg-gray-800 flex items-center justify-center text-gray-500">
                No Screenshot Uploaded
              </div>
            )}

          </div>

          <div className="bg-gray-900 rounded-2xl p-6">

            <h2 className="text-2xl font-bold mb-6">
              Trade Information
            </h2>

            <div className="grid grid-cols-2 gap-5">

              <div>
                <p className="text-gray-400">Date</p>
                <p>{trade.trade_date}</p>
              </div>

              <div>
                <p className="text-gray-400">Direction</p>
                <p>{trade.direction}</p>
              </div>

              <div>
                <p className="text-gray-400">Entry</p>
                <p>{trade.entry}</p>
              </div>

              <div>
                <p className="text-gray-400">Exit</p>
                <p>{trade.exit}</p>
              </div>

              <div>
                <p className="text-gray-400">P&L</p>

                <p
                  className={`font-bold ${
                    trade.pnl >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  ${trade.pnl}
                </p>

              </div>

              <div>
                <p className="text-gray-400">Risk Reward</p>
                <p>{trade.risk_reward ?? "-"}</p>
              </div>

              <div>
                <p className="text-gray-400">Strategy</p>
                <p>{trade.strategy || "-"}</p>
              </div>

              <div>
                <p className="text-gray-400">Session</p>
                <p>{trade.session || "-"}</p>
              </div>

              <div>
                <p className="text-gray-400">Timeframe</p>
                <p>{trade.timeframe || "-"}</p>
              </div>

              <div>
                <p className="text-gray-400">Emotion</p>
                <p>{trade.emotion || "-"}</p>
              </div>

            </div>

          </div>

        </div>

        <div className="bg-gray-900 rounded-2xl p-6 mt-8">

          <h2 className="text-2xl font-bold mb-4">
            Trade Notes
          </h2>

          <p className="text-gray-300 whitespace-pre-wrap">
            {trade.notes || "No notes added."}
          </p>

        </div>

        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl p-8 mt-8">
          <h2 className="text-3xl font-bold mb-4">
            🤖 AI Trade Review
          </h2>

          <p className="text-lg text-gray-100 mb-6">
            Get personalized AI feedback on this trade, including strengths,
            weaknesses, trade management, and suggestions for improvement.
          </p>

          <button
            className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition"
          >
            Analyze Trade
          </button>

        </div>
              </div>

    </main>
  );
}