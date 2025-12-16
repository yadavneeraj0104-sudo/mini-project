
import { create } from 'zustand';
import { produce } from 'immer';

// Define the interface for a single cart item
interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

// Define the state and actions for the cart store
interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  incrementItem: (id: string) => void;
  decrementItem: (id: string) => void;
  clearCart: () => void;
}

export const useCart = create<CartState>((set) => ({
  items: [],
  addItem: (item) =>
    set(
      produce((state: CartState) => {
        const existingItem = state.items.find((i) => i.id === item.id);
        if (existingItem) {
          existingItem.quantity++;
        } else {
          state.items.push({ ...item, quantity: 1 });
        }
      })
    ),
  removeItem: (id) =>
    set(
      produce((state: CartState) => {
        state.items = state.items.filter((item) => item.id !== id);
      })
    ),
  incrementItem: (id) =>
    set(
      produce((state: CartState) => {
        const item = state.items.find((i) => i.id === id);
        if (item) {
          item.quantity++;
        }
      })
    ),
  decrementItem: (id) =>
    set(
      produce((state: CartState) => {
        const item = state.items.find((i) => i.id === id);
        if (item && item.quantity > 1) {
          item.quantity--;
        }
      })
    ),
  clearCart: () => set({ items: [] }),
}));
