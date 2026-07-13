"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AddTradePage() {
  const router = useRouter();

  // Trade Info
  const [pair, setPair] = useState("");
  const [direction, setDirection] = useState("");
  const [tradeDate, setTradeDate] = useState("");
  const [strategy, setStrategy] = useState("");
  const [session, setSession] = useState("");
  const [timeframe, setTimeframe] = useState("");

  // Prices
  const [entry, setEntry] = useState("");
  const [exit, setExit] = useState("");
  const [pnl, setPnl] = useState("");
  const [riskReward, setRiskReward] = useState("");
  const [riskPercent, setRiskPercent] = useState("");

  // Psychology
  const [emotion, setEmotion] = useState("");
  const [notes, setNotes] = useState("");

  // Screenshot
  const [image, setImage] = useState<File | null>(null);

  const routerPush = router.push;

  async function saveTrade() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("You must be logged in.");
      return;
    }

    let imageUrl = "";

    if (image) {
      const safeFileName = image.name.replace(
        /[^a-zA-Z0-9.-]/g,
        "_"
      );

      const fileName = `${user.id}/${Date.now()}-${safeFileName}`;

      const { error: uploadError } = await supabase.storage
        .from("trade-images")
        .upload(fileName, image);

      if (uploadError) {
        alert(uploadError.message);
        return;
      }

      const { data } = supabase.storage
        .from("trade-images")
        .getPublicUrl(fileName);

      imageUrl = data.publicUrl;
    }

    const { error } = await supabase
      .from("trades")
      .insert([
        {
          user_id: user.id,

          pair,
          direction,

          trade_date: tradeDate,

          strategy,

          session,

          timeframe,

          entry: Number(entry),

          exit: Number(exit),

          pnl: Number(pnl),

          risk_reward:
            riskReward === ""
              ? null
              : Number(riskReward),

          risk_percent:
            riskPercent === ""
              ? null
              : Number(riskPercent),

          emotion,

          notes,

          image_url: imageUrl,
        },
      ]);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Trade Saved!");

    routerPush("/dashboard");
  }
  return (
  <main className="min-h-screen bg-gray-950 text-white flex justify-center p-8">
    <div className="bg-gray-900 rounded-2xl shadow-xl p-8 w-full max-w-3xl">

      <h1 className="text-4xl font-bold mb-8">
        Add Trade
      </h1>

      {/* Trade Information */}

      <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
        Trade Information
      </h2>

      <div className="grid md:grid-cols-2 gap-4 mb-8">

        <input
          placeholder="Pair (EUR/USD)"
          value={pair}
          onChange={(e) => setPair(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        />

        <select
          value={direction}
          onChange={(e) => setDirection(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        >
          <option value="">Direction</option>
          <option value="Buy">Buy</option>
          <option value="Sell">Sell</option>
        </select>

        <input
          type="date"
          value={tradeDate}
          onChange={(e) => setTradeDate(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        />

        <input
          placeholder="Strategy"
          value={strategy}
          onChange={(e) => setStrategy(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        />

        <select
          value={session}
          onChange={(e) => setSession(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        >
          <option value="">Trading Session</option>
          <option value="Asia">Asia</option>
          <option value="London">London</option>
          <option value="New York">New York</option>
        </select>

        <select
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        >
          <option value="">Timeframe</option>
          <option value="1m">1 Minute</option>
          <option value="5m">5 Minutes</option>
          <option value="15m">15 Minutes</option>
          <option value="30m">30 Minutes</option>
          <option value="1H">1 Hour</option>
          <option value="4H">4 Hour</option>
          <option value="Daily">Daily</option>
        </select>

      </div>

      {/* Prices */}

      <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
        Prices & Risk
      </h2>

      <div className="grid md:grid-cols-2 gap-4 mb-8">

        <input
          type="number"
          placeholder="Entry Price"
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        />

        <input
          type="number"
          placeholder="Exit Price"
          value={exit}
          onChange={(e) => setExit(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        />

        <input
          type="number"
          placeholder="Profit / Loss"
          value={pnl}
          onChange={(e) => setPnl(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        />

        <input
          type="number"
          step="0.1"
          placeholder="Risk : Reward"
          value={riskReward}
          onChange={(e) => setRiskReward(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        />

        <input
          type="number"
          step="0.1"
          placeholder="Risk %"
          value={riskPercent}
          onChange={(e) => setRiskPercent(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        />

      </div>

      {/* Psychology */}

      <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
        Psychology
      </h2>

      <div className="grid gap-4 mb-8">

        <select
          value={emotion}
          onChange={(e) => setEmotion(e.target.value)}
          className="p-3 rounded-lg bg-gray-800"
        >
          <option value="">Emotion Before Trade</option>
          <option value="Confident">Confident</option>
          <option value="Calm">Calm</option>
          <option value="Neutral">Neutral</option>
          <option value="Fearful">Fearful</option>
          <option value="Greedy">Greedy</option>
          <option value="Frustrated">Frustrated</option>
        </select>

        <textarea
          placeholder="Trade Notes..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={6}
          className="p-3 rounded-lg bg-gray-800"
        />

      </div>

      {/* Screenshot */}

      <h2 className="text-xl font-semibold mb-4 border-b border-gray-700 pb-2">
        Screenshot
      </h2>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files?.[0] || null)}
        className="mb-8"
      />

      <button
        onClick={saveTrade}
        className="w-full bg-blue-600 hover:bg-blue-700 transition p-4 rounded-xl text-lg font-bold"
      >
        Save Trade
      </button>

    </div>
  </main>
);
}