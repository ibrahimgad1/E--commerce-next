"use client";

import { useCartStore } from "@/store";
import CartItemRow from "./CartItemRow";
import Link from "next/link";

export default function CartItems() {
  const items = useCartStore((s) => s.items);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <p className="text-5xl">🛒</p>
        <h2 className="text-lg font-semibold text-gray-900">Your cart is empty</h2>
        <p className="text-sm text-gray-400">Add some products to get started</p>
        <Link
          href="/products"
          className="mt-2 px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6">
      {items.map((item) => (
        <CartItemRow key={item.product.id} item={item} />
      ))}
    </div>
  );
}