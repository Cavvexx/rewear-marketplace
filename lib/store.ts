import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  id: string;
  name: string | null;
  email: string | null;
}

interface Product {
  id: string;
  title: string;
  price: number;
  images: string[];
  status: string;
}

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: Product) => void;
  clearProducts: () => void;
  favorites: string[];
  setFavorites: (favorites: string[]) => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      setUser: (user) => set({ user }),
      products: [],
      setProducts: (products) => set({ products }),
      addProduct: (product) => set((state) => ({ 
        products: [product, ...state.products] 
      })),
      clearProducts: () => set({ products: [] }),
      favorites: [],
      setFavorites: (favorites) => set({ favorites }),
      toggleFavorite: (productId) => set((state) => {
        const isFav = state.favorites.includes(productId);
        if (isFav) {
          return { favorites: state.favorites.filter(id => id !== productId) };
        } else {
          return { favorites: [...state.favorites, productId] };
        }
      }),
      isFavorite: (productId) => get().favorites.includes(productId),
    }),
    {
      name: "rewear-storage",
      partialize: (state) => ({ favorites: state.favorites }),
    }
  )
);
