import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product, ShippingOption } from "@/types";

const SHIPPING_OPTIONS: ShippingOption[] = [
  { id: "standard", label: "Standard Shipping", price: 5.99, estimatedDays: "5–7 days" },
  { id: "express", label: "Express Shipping", price: 14.99, estimatedDays: "2–3 days" },
  { id: "overnight", label: "Overnight", price: 29.99, estimatedDays: "Next day" },
];

interface CartStore {
  items: CartItem[];
  selectedShipping: ShippingOption;
  shippingOptions: ShippingOption[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setShipping: (shippingId: string) => void;
  subtotal: () => number;
  total: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      shippingOptions: SHIPPING_OPTIONS,
      selectedShipping: SHIPPING_OPTIONS[0],

      addItem: (product, quantity = 1) => {
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, { product, quantity }] };
        });
      },

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        })),

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) return get().removeItem(productId);
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, quantity } : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      setShipping: (shippingId) => {
        const option = SHIPPING_OPTIONS.find((o) => o.id === shippingId);
        if (option) set({ selectedShipping: option });
      },

      subtotal: () =>
        get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),

      total: () => get().subtotal() + get().selectedShipping.price,

      itemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    { name: "cart-storage" } // persists to localStorage automatically
  )
);