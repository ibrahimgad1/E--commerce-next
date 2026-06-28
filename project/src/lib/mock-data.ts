import type { Product, Category } from "@/types";

export const categories: Category[] = [
  { id: "1", name: "Electronics", slug: "electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400" },
  { id: "2", name: "Clothing", slug: "clothing", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400" },
  { id: "3", name: "Home & Garden", slug: "home-garden", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400" },
  { id: "4", name: "Sports", slug: "sports", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life and studio-quality sound.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    category: "electronics",
    rating: 4.5,
    stock: 20,
  },
  {
    id: "2",
    name: "Running Sneakers",
    description: "Lightweight and breathable running shoes designed for comfort on long distances.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    category: "sports",
    rating: 4.3,
    stock: 15,
  },
  {
    id: "3",
    name: "Minimalist Watch",
    description: "Elegant stainless steel watch with a clean dial and genuine leather strap.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    category: "clothing",
    rating: 4.7,
    stock: 8,
  },
  {
    id: "4",
    name: "Scented Candle Set",
    description: "Set of 3 hand-poured soy wax candles with calming lavender, vanilla and cedar scents.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=400",
    category: "home-garden",
    rating: 4.6,
    stock: 30,
  },
  {
    id: "5",
    name: "Mechanical Keyboard",
    description: "Compact TKL mechanical keyboard with RGB backlight and tactile brown switches.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400",
    category: "electronics",
    rating: 4.4,
    stock: 12,
  },
  {
    id: "6",
    name: "Yoga Mat",
    description: "Non-slip eco-friendly yoga mat, 6mm thick with alignment lines and carry strap.",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1601925228000-9e0a4f0b7e09?w=400",
    category: "sports",
    rating: 4.2,
    stock: 25,
  },
  {
    id: "7",
    name: "Linen Shirt",
    description: "Relaxed-fit premium linen shirt, breathable and perfect for warm weather.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400",
    category: "clothing",
    rating: 4.1,
    stock: 18,
  },
  {
    id: "8",
    name: "Ceramic Plant Pot",
    description: "Handcrafted ceramic pot with drainage hole and matching tray, ideal for indoor plants.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400",
    category: "home-garden",
    rating: 4.8,
    stock: 40,
  },
];

// Simulate async fetch like a real API call
export async function getFeaturedProducts(): Promise<Product[]> {
  return products.slice(0, 4);
}

export async function getAllProducts(): Promise<Product[]> {
  return products;
}

export async function getProductById(id: string): Promise<Product | null> {
  return products.find((p) => p.id === id) ?? null;
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  return products.filter((p) => p.category === slug);
}

export async function getCategories(): Promise<Category[]> {
  return categories;
}