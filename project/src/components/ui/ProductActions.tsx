"use client";

import { useState } from "react";
import { useCartStore } from "@/store";
import type { Product } from "@/types";
import QuantitySelector from "./QuantitySelector";
import WishlistButton from "./WishlistButton";

export default function ProductActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  function handleAddToCart() {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  if (product.stock === 0) {
    return (
      <div className="px-6 py-3 rounded-xl bg-gray-100 text-gray-400 text-sm font-medium text-center">
        Out of stock
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <QuantitySelector stock={product.stock} onChange={setQuantity} />

      <div className="flex gap-3">
        <button
          onClick={handleAddToCart}
          className={`flex-1 py-3 px-6 rounded-xl text-sm font-semibold transition
            ${added
              ? "bg-green-500 text-white"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
            }`}
        >
          {added ? "✓ Added to cart!" : "Add to Cart"}
        </button>

        <div className="border border-gray-200 rounded-xl flex items-center justify-center px-3">
          <WishlistButton productId={product.id} />
        </div>
      </div>
    </div>
  );
}