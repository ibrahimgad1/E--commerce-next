"use client";

import { useCartStore } from "@/store";
import { handleSignOut } from "@/lib/auth-actions";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

interface Props {
  user: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
  } | null;
}

export default function NavbarClient({ user }: Props) {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const itemCount = useCartStore((s) => s.itemCount());

  useEffect(() => {
    setMounted(true);
  }, []);

  // 🚨 Prevent hydration mismatch
  if (!mounted) return null;

  return (
    <div className="flex items-center gap-4">
      {/* Cart */}
      <Link href="/cart" className="relative p-2 text-gray-600 hover:text-gray-900 transition">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>

        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
            {itemCount}
          </span>
        )}
      </Link>

      {/* User */}
      {user ? (
        <div className="relative">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 focus:outline-none"
          >
            {user.image ? (
              <Image
                src={user.image}
                alt={user.name ?? "User"}
                width={32}
                height={32}
                className="rounded-full border border-gray-200"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-medium text-sm">
                {user.name?.[0] ?? "U"}
              </div>
            )}
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
              <Link href="/profile" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-gray-50">
                My Profile
              </Link>
              <Link href="/cart" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm hover:bg-gray-50">
                My Cart
              </Link>
              <hr className="my-1 border-gray-100" />
              <button
                onClick={() => handleSignOut()}
                className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-50"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      ) : (
        <Link
          href="/login"
          className="text-sm font-medium px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
        >
          Sign in
        </Link>
      )}
    </div>
  );
}