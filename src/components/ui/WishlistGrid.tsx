"use client";

import { useProfileStore } from "@/store";
import { products } from "@/lib/mock-data";
import ProductCard from "./ProductCard";
import Link from "next/link";

const EMPTY: string[] = [];

export default function WishlistGrid() {
  const wishlist = useProfileStore((s) => s.profile?.wishlist ?? EMPTY);
  const wishlisted = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col gap-5">
      <h2 className="font-bold text-gray-900 text-lg">
        Wishlist
        {wishlisted.length > 0 && (
          <span className="ml-2 text-sm font-normal text-gray-400">
            ({wishlisted.length})
          </span>
        )}
      </h2>

      {wishlisted.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-12 text-center">
          <p className="text-4xl">🤍</p>
          <p className="font-medium text-gray-700">Your wishlist is empty</p>
          <p className="text-sm text-gray-400">
            Tap the heart on any product to save it here
          </p>
          <Link href="/products" className="mt-1 text-sm text-indigo-600 hover:underline font-medium">
            Browse products →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {wishlisted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}