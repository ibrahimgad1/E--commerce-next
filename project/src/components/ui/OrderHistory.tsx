"use client";

import { useProfileStore } from "@/store";
import type { Order } from "@/types";
import Link from "next/link";

const EMPTY: Order[] = [];

const STATUS_STYLES = {
  pending: "bg-yellow-50 text-yellow-700",
  shipped: "bg-blue-50 text-blue-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700",
};

export default function OrderHistory() {
  const orders = useProfileStore((s) => s.profile?.orders ?? EMPTY);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5">
      <h2 className="font-bold text-gray-900 text-lg">Order History</h2>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-12 text-center">
          <p className="text-4xl">📦</p>
          <p className="font-medium text-gray-700">No orders yet</p>
          <p className="text-sm text-gray-400">
            Your orders will appear here after you checkout
          </p>
          <Link href="/products" className="mt-1 text-sm text-indigo-600 hover:underline font-medium">
            Start shopping →
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => (
            <div key={order.id} className="border border-gray-100 rounded-xl p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-900">Order #{order.id}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{order.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${STATUS_STYLES[order.status]}`}>
                    {order.status}
                  </span>
                  <span className="text-sm font-bold text-indigo-600">
                    ${order.total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                {order.items.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-xs text-gray-500">
                    <span>{item.product.name} × {item.quantity}</span>
                    <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}