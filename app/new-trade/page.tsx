export default function NewTradePage() {
  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        Add New Trade
      </h1>

      <div className="max-w-2xl bg-gray-900 p-8 rounded-xl space-y-6">

        <div>
          <label className="block mb-2">Ticker</label>
          <input
            className="w-full p-3 rounded bg-gray-800"
            placeholder="AAPL"
          />
        </div>

        <div>
          <label className="block mb-2">Buy Price</label>
          <input
            type="number"
            className="w-full p-3 rounded bg-gray-800"
          />
        </div>

        <div>
          <label className="block mb-2">Sell Price</label>
          <input
            type="number"
            className="w-full p-3 rounded bg-gray-800"
          />
        </div>

        <div>
          <label className="block mb-2">Notes</label>
          <textarea
            className="w-full p-3 rounded bg-gray-800"
            rows={5}
            placeholder="Why did you take this trade?"
          />
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg">
          Save Trade
        </button>

      </div>
    </main>
  );
}