// src/store/cartStore.js
import { create } from 'zustand';

export const useCartStore = create((set) => ({
  // State
  items: [],

  // Add item to cart (or increase quantity if already exists)
  addToCart: (product) => set((state) => {
    const existingItem = state.items.find((item) => item._id === product._id);
    if (existingItem) {
      return {
        items: state.items.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + (product.quantity || 1) }
            : item
        ),
      };
    }
    return { items: [...state.items, { ...product, quantity: product.quantity || 1 }] };
  }),

  // Remove item from cart
  removeFromCart: (productId) => set((state) => ({
    items: state.items.filter((item) => item._id !== productId),
  })),

  // Update item quantity
  updateQuantity: (productId, quantity) => set((state) => ({
    items: state.items.map((item) =>
      item._id === productId ? { ...item, quantity } : item
    ),
  })),

  // Clear entire cart
  clearCart: () => set({ items: [] }),
}));