"use client";

import { useCartStore } from "@/store";
import type { Product } from "@/types";
import { useState } from "react";

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <button
      onClick={handleAdd}
      disabled={product.stock === 0}
      className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition
        ${added
          ? "bg-green-500 text-white"
          : product.stock === 0
          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
          : "bg-indigo-600 text-white hover:bg-indigo-700"
        }`}
    >
      {added ? "✓ Added!" : product.stock === 0 ? "Out of stock" : "Add to Cart"}
    </button>
  );
}