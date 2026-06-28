import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import AddToCartButton from "./AddToCartButton";
import WishlistButton from "./WishlistButton";
import ExpandableDescription from "./ExpandableDescription";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition">
      {/* Image */}
      <Link href={`/products/${product.id}`} className="relative h-48 block overflow-hidden bg-gray-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover hover:scale-105 transition duration-300"
        />
        {/* Wishlist overlaid on image */}
        <div className="absolute top-2 right-2 bg-white rounded-full shadow">
          <WishlistButton productId={product.id} />
        </div>
      </Link>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/products/${product.id}`}>
            <h3 className="font-semibold text-gray-900 text-sm leading-tight hover:text-indigo-600 transition">
              {product.name}
            </h3>
          </Link>
          <span className="text-indigo-600 font-bold text-sm whitespace-nowrap">
            ${product.price}
          </span>
        </div>

        {/* Expandable description */}
        <ExpandableDescription text={product.description} />

        {/* Rating */}
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <span className="text-yellow-400">★</span>
          <span>{product.rating}</span>
          <span className="text-gray-300">·</span>
          <span className="capitalize">{product.category}</span>
        </div>

        <div className="mt-auto pt-2">
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}