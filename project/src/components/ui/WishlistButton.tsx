"use client";

import { useProfileStore } from "@/store";
import { addToWishlist } from "@/lib/wishlist-actions";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function WishlistButton({ productId }: { productId: string }) {
  const { data: session } = useSession();
  const router = useRouter();
  const { profile, addToWishlist: addToStore, removeFromWishlist } = useProfileStore();
  const isWishlisted = profile?.wishlist.includes(productId) ?? false;
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (!session) {
      router.push("/login");
      return;
    }

    setLoading(true);
    try {
      if (isWishlisted) {
        removeFromWishlist(productId);
      } else {
        await addToWishlist(productId);
        addToStore(productId);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
      className={`p-2 rounded-full transition
        ${isWishlisted
          ? "text-red-500 hover:text-red-400"
          : "text-gray-300 hover:text-red-400"
        }`}
    >
      <svg className="w-5 h-5" fill={isWishlisted ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    </button>
  );
}