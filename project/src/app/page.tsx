import { getFeaturedProducts, getCategories } from "@/lib/mock-data";
import Navbar from "@/components/layout/Navbar";
import ProductCard from "@/components/ui/ProductCard";
import CategoryCard from "@/components/ui/CategoryCard";
import Link from "next/link";

export default async function HomePage() {
  // Both fetched on the server — no client needed for data
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ]);

  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-16">

        {/* Hero */}
        <section className="rounded-3xl bg-indigo-600 text-white px-8 py-16 flex flex-col gap-4 items-start">
          <span className="text-indigo-200 text-sm font-medium uppercase tracking-widest">
            New arrivals
          </span>
          <h1 className="text-4xl font-bold leading-tight max-w-md">
            Find what you love. Fast.
          </h1>
          <p className="text-indigo-100 max-w-sm text-sm leading-relaxed">
            Browse hundreds of products across electronics, clothing, sports and more.
          </p>
          <Link
            href="/products"
            className="mt-2 bg-white text-indigo-600 font-semibold px-6 py-3 rounded-xl hover:bg-indigo-50 transition text-sm"
          >
            Shop now →
          </Link>
        </section>

        {/* Categories — server component data, no client needed */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-gray-900">Shop by category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        {/* Featured Products — server fetched, client Add to Cart button inside */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Featured products</h2>
            <Link href="/products" className="text-sm text-indigo-600 hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

      </main>
    </>
  );
}