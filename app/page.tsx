import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">

      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-blue-500">
          Trading Journal
        </h1>

        <div className="space-x-6">
          <button className="hover:text-blue-400">Features</button>
          <button className="hover:text-blue-400">Pricing</button>
          <Link href="/login" className="hover:text-blue-400">
  Login
</Link>
<Link href="/signup" className="hover:text-blue-400">
  Sign Up
</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center mt-32 px-6">

        <h2 className="text-6xl font-extrabold max-w-4xl">
          Become a Better Trader
        </h2>

        <p className="mt-6 text-xl text-gray-400 max-w-2xl">
          Journal every trade, analyze your performance, discover your mistakes,
          and grow into a consistently profitable trader.
        </p>

        <button className="mt-10 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl text-xl font-bold">
          Get Started Free
        </button>

      </section>

    </main>
  );
}