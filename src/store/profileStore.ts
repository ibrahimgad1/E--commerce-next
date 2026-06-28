import { create } from "zustand";
import type { UserProfile, Order } from "@/types";

interface ProfileStore {
  profile: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  setProfile: (profile: UserProfile | null) => void;
  updateProfile: (updates: Partial<Pick<UserProfile, "name" | "address" | "phone">>) => void;
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  addOrder: (order: Order) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useProfileStore = create<ProfileStore>()((set, get) => ({
  profile: null,
  isLoading: false,
  error: null,

  setProfile: (profile) => set({ profile }),

  updateProfile: (updates) => {
    const current = get().profile;
    if (!current) return;
    set({ profile: { ...current, ...updates } });
  },

  addToWishlist: (productId) => {
    const current = get().profile;
    if (!current || current.wishlist.includes(productId)) return;
    set({ profile: { ...current, wishlist: [...current.wishlist, productId] } });
  },

  removeFromWishlist: (productId) => {
    const current = get().profile;
    if (!current) return;
    set({ profile: { ...current, wishlist: current.wishlist.filter((id) => id !== productId) } });
  },

  addOrder: (order) => {
    const current = get().profile;
    if (!current) return;
    set({ profile: { ...current, orders: [order, ...current.orders] } });
  },

  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));