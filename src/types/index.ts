export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  stock: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  slug: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingOption {
  id: string;
  label: string;
  price: number;
  estimatedDays: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: "pending" | "shipped" | "delivered" | "cancelled";
  items: CartItem[];
}

export interface UserProfile {
  name: string;
  email: string;
  image: string;
  address?: string;
  phone?: string;
  orders: Order[];
  wishlist: string[];
}