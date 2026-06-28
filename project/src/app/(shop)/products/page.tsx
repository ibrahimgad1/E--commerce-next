import { getAllProducts, getCategories } from "@/lib/mock-data";
import Navbar from "@/components/layout/Navbar";
import ProductCard from "@/components/ui/ProductCard";
import FilterBar from "@/components/ui/FilterBar";
import { Suspense } from "react";
import type { Product } from "@/types";

interface SearchParams {
  category?: string;
  sort?: string;
}

function applyFiltersAndSort(products: Product[], params: SearchParams): Product[] {
  let result = [...products];

  if (params.category) {
    result = result.filter((p) => p.category === params.category);
  }

  if (params.sort === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (params.sort === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (params.sort === "rating") {
    result.sort((a, b) => b.rating - a.rating);
  }

  return result;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const allProducts = await getAllProducts();
  const filtered = applyFiltersAndSort(allProducts, params);

  return (
    <>
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-8">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Products</h1>
          <p className="text-sm text-gray-500 mt-1">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>

        <Suspense fallback={<div className="h-10 animate-pulse bg-gray-100 rounded-xl" />}>
          <FilterBar />
        </Suspense>

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-4xl mb-3">🛍️</p>
            <p className="font-medium">No products found</p>
            <p className="text-sm mt-1">Try a different category or sort option</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}