import { create } from "zustand";
import type { Product, Category } from "@/types";

interface ProductStore {
  featuredProducts: Product[];
  categories: Category[];
  currentProduct: Product | null;
  allProducts: Product[];
  isLoading: boolean;
  error: string | null;
  setFeaturedProducts: (products: Product[]) => void;
  setCategories: (categories: Category[]) => void;
  setCurrentProduct: (product: Product | null) => void;
  setAllProducts: (products: Product[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useProductStore = create<ProductStore>()((set) => ({
  featuredProducts: [],
  categories: [],
  currentProduct: null,
  allProducts: [],
  isLoading: false,
  error: null,
  setFeaturedProducts: (products) => set({ featuredProducts: products }),
  setCategories: (categories) => set({ categories }),
  setCurrentProduct: (product) => set({ currentProduct: product }),
  setAllProducts: (products) => set({ allProducts: products }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));