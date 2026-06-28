import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/types";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/products?category=${category.slug}`}
      className="relative rounded-2xl overflow-hidden h-32 block group"
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        className="object-cover group-hover:scale-105 transition duration-300"
      />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />
      <span className="absolute inset-0 flex items-center justify-center text-white font-semibold text-sm">
        {category.name}
      </span>
    </Link>
  );
}