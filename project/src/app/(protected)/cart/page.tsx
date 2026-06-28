import Navbar from "@/components/layout/Navbar";
import CartItems from "@/components/ui/CartItems";
import OrderSummary from "@/components/ui/OrderSummary";
import Link from "next/link";

export default function CartPage() {
  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-8">

        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">My Cart</h1>
          <Link
            href="/products"
            className="text-sm text-indigo-600 hover:underline"
          >
            ← Continue shopping
          </Link>
        </div>

        {/* Two column layout on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* Left — cart items (takes 2 cols) */}
          <div className="lg:col-span-2">
            <CartItems />
          </div>

          {/* Right — order summary (sticky) */}
          <div>
            <OrderSummary />
          </div>

        </div>
      </main>
    </>
  );
}