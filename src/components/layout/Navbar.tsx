
import Link from "next/link";
import { auth } from "../../../auth";
import NavbarClient from "./NavbarClient";


export default async function Navbar() {
  const session = await auth();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-gray-900 tracking-tight">
          shop<span className="text-indigo-600">.</span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-gray-900 transition">Home</Link>
          <Link href="/products" className="hover:text-gray-900 transition">Products</Link>
        </nav>

        {/* Right side — cart + user (client) */}
        <NavbarClient user={session?.user ?? null} />
      </div>
    </header>
  );
}