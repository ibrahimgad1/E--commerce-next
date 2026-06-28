"use client";

import { useState } from "react";

interface Props {
  stock: number;
  onChange: (quantity: number) => void;
}

export default function QuantitySelector({ stock, onChange }: Props) {
  const [quantity, setQuantity] = useState(1);

  function update(val: number) {
    const clamped = Math.min(Math.max(1, val), stock);
    setQuantity(clamped);
    onChange(clamped);
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => update(quantity - 1)}
        disabled={quantity <= 1}
        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
      >
        −
      </button>
      <span className="w-6 text-center font-medium text-gray-900 text-sm">
        {quantity}
      </span>
      <button
        onClick={() => update(quantity + 1)}
        disabled={quantity >= stock}
        className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
      >
        +
      </button>
      <span className="text-xs text-gray-400">{stock} in stock</span>
    </div>
  );
}