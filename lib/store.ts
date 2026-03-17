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
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      products: [],
      setProducts: (products) => set({ products }),
      addProduct: (product) => set((state) => ({ 
        products: [product, ...state.products] 
      })),
      clearProducts: () => set({ products: [] }),
    }),
    {
      name: "rewear-storage",
    }
  )
);
