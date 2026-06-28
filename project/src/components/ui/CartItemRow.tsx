"use client";

import { useCartStore } from "@/store";
import type { CartItem } from "@/types";
import Image from "next/image";
import Link from "next/link";

export default function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex gap-4 py-5 border-b border-gray-100 last:border-0">
      {/* Image */}
      <Link href={`/products/${item.product.id}`} className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
        <Image
          src={item.product.image}
          alt={item.product.name}
          fill
          className="object-cover"
        />
      </Link>

      {/* Info */}
      <div className="flex flex-col gap-1 flex-1 min-w-0">
        <Link
          href={`/products/${item.product.id}`}
          className="font-medium text-sm text-gray-900 hover:text-indigo-600 transition truncate"
        >
          {item.product.name}
        </Link>
        <span className="text-xs text-gray-400 capitalize">{item.product.category}</span>
        <span className="text-indigo-600 font-bold text-sm">
          ${(item.product.price * item.quantity).toFixed(2)}
        </span>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-end justify-between shrink-0">
        {/* Remove */}
        <button
          onClick={() => removeItem(item.product.id)}
          className="text-gray-300 hover:text-red-400 transition"
          title="Remove item"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Quantity */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
            className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition text-sm"
          >
            −
          </button>
          <span className="text-sm font-medium text-gray-900 w-4 text-center">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            disabled={item.quantity >= item.product.stock}
            className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition text-sm"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}