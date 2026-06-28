import Navbar from "@/components/layout/Navbar";
import Link from "next/link";

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-10 flex flex-col items-center gap-6 text-center">
        <p className="text-5xl">🚧</p>
        <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
        <p className="text-gray-500 text-sm">Coming in the next phase.</p>
        <Link href="/cart" className="text-sm text-indigo-600 hover:underline">
          ← Back to cart
        </Link>
      </main>
    </>
  );
}