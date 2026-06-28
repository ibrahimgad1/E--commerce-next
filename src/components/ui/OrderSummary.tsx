"use client";

import { useCartStore } from "@/store";
import { useRouter } from "next/navigation";

export default function OrderSummary() {
  const router = useRouter();
  const {
    items,
    shippingOptions,
    selectedShipping,
    setShipping,
    subtotal,
    total,
  } = useCartStore();

  if (items.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5 sticky top-24">
      <h2 className="font-bold text-gray-900 text-lg">Order Summary</h2>

      <div className="flex flex-col gap-2 text-sm">
        {items.map((item) => (
          <div key={item.product.id} className="flex justify-between text-gray-600">
            <span className="truncate max-w-[160px]">
              {item.product.name} × {item.quantity}
            </span>
            <span className="font-medium text-gray-900">
              ${(item.product.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <hr className="border-gray-100" />

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-gray-900">Shipping</p>
        {shippingOptions.map((option) => (
          <label
            key={option.id}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl border cursor-pointer transition text-sm
              ${selectedShipping.id === option.id
                ? "border-indigo-500 bg-indigo-50"
                : "border-gray-200 hover:border-gray-300"
              }`}
          >
            <div className="flex items-center gap-2">
              <input
                type="radio"
                name="shipping"
                value={option.id}
                checked={selectedShipping.id === option.id}
                onChange={() => setShipping(option.id)}
                className="accent-indigo-600"
              />
              <div>
                <p className="font-medium text-gray-900">{option.label}</p>
                <p className="text-xs text-gray-400">{option.estimatedDays}</p>
              </div>
            </div>
            <span className="font-semibold text-gray-900">
              ${option.price.toFixed(2)}
            </span>
          </label>
        ))}
      </div>

      <hr className="border-gray-100" />

      <div className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>${subtotal().toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span>${selectedShipping.price.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-gray-900 text-base pt-1 border-t border-gray-100">
          <span>Total</span>
          <span className="text-indigo-600">${total().toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={() => router.push("/checkout")}
        className="w-full py-3 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 transition"
      >
        Proceed to Checkout →
      </button>

      <p className="text-xs text-center text-gray-400">
        Secure checkout · Free returns
      </p>
    </div>
  );
}