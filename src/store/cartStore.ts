import type { Producto } from '@src/database/types';
import { create } from 'zustand';

export interface CartItem {
  producto: Producto;
  cantidad: number;
}

interface CartState {
  items: CartItem[];
  addItem: (producto: Producto, cantidad?: number) => void;
  removeItem: (productoId: number) => void;
  updateQuantity: (productoId: number, cantidad: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addItem: (producto, cantidad = 1) => {
    set((state) => {
      const existing = state.items.find((i) => i.producto.id === producto.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.producto.id === producto.id
              ? { ...i, cantidad: i.cantidad + cantidad }
              : i,
          ),
        };
      }
      return { items: [...state.items, { producto, cantidad }] };
    });
  },

  removeItem: (productoId) => {
    set((state) => ({
      items: state.items.filter((i) => i.producto.id !== productoId),
    }));
  },

  updateQuantity: (productoId, cantidad) => {
    if (cantidad <= 0) {
      get().removeItem(productoId);
      return;
    }
    set((state) => ({
      items: state.items.map((i) =>
        i.producto.id === productoId ? { ...i, cantidad } : i,
      ),
    }));
  },

  clearCart: () => set({ items: [] }),

  getTotal: () =>
    get().items.reduce(
      (sum, i) => sum + i.producto.precio * i.cantidad,
      0,
    ),

  getItemCount: () =>
    get().items.reduce((sum, i) => sum + i.cantidad, 0),
}));
