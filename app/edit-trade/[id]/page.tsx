"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useParams, useRouter } from "next/navigation";

export default function EditTradePage() {
  const params = useParams();
  const router = useRouter();

  const [pair, setPair] = useState("");
  const [direction, setDirection] = useState("");
  const [entry, setEntry] = useState("");
  const [exit, setExit] = useState("");
  const [pnl, setPnl] = useState("");
  const [notes, setNotes] = useState("");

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

    setPair(data.pair);
    setDirection(data.direction);
    setEntry(String(data.entry));
    setExit(String(data.exit));
    setPnl(String(data.pnl));
    setNotes(data.notes || "");
  }

  async function updateTrade() {
    const { error } = await supabase
      .from("trades")
      .update({
        pair,
        direction,
        entry: Number(entry),
        exit: Number(exit),
        pnl: Number(pnl),
        notes,
      })
      .eq("id", params.id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Trade updated!");

    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white flex justify-center items-center p-6">
      <div className="bg-gray-900 p-8 rounded-xl w-full max-w-xl">
        <h1 className="text-3xl font-bold mb-6">
          Edit Trade
        </h1>

        <input
          placeholder="Pair"
          value={pair}
          onChange={(e) => setPair(e.target.value)}
          className="w-full mb-4 p-3 rounded bg-gray-800"
        />

        <select
          value={direction}
          onChange={(e) => setDirection(e.target.value)}
          className="w-full mb-4 p-3 rounded bg-gray-800"
        >
          <option value="Buy">Buy</option>
          <option value="Sell">Sell</option>
        </select>

        <input
          type="number"
          placeholder="Entry"
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          className="w-full mb-4 p-3 rounded bg-gray-800"
        />

        <input
          type="number"
          placeholder="Exit"
          value={exit}
          onChange={(e) => setExit(e.target.value)}
          className="w-full mb-4 p-3 rounded bg-gray-800"
        />

        <input
          type="number"
          placeholder="Profit / Loss"
          value={pnl}
          onChange={(e) => setPnl(e.target.value)}
          className="w-full mb-4 p-3 rounded bg-gray-800"
        />

        <textarea
          placeholder="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full mb-6 p-3 rounded bg-gray-800"
          rows={5}
        />

        <button
          onClick={updateTrade}
          className="w-full bg-green-600 hover:bg-green-700 p-3 rounded-lg font-semibold"
        >
          Save Changes
        </button>
      </div>
    </main>
  );
}