"use client";
import React, { useState } from "react";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import CategoryBar from "@/components/CategoryBar";
import { SlidersHorizontal } from "lucide-react";

export default function Home() {
  const [showFilters, setShowFilters] = useState(false);

  // Updated mock data for Clothes and Shoes
  const products = [
    {
      id: 1,
      title: "Levi's 501 Vintage 90s",
      price: 45,
      location: "Madrid",
      img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
    },
    {
      id: 2,
      title: "Nike Air Jordan 1 Chicago",
      price: 180,
      location: "Barcelona",
      img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500",
    },
    {
      id: 3,
      title: "Camiseta Gráfica Nirvana",
      price: 35,
      location: "Valencia",
      img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    },
    {
      id: 4,
      title: "Chaqueta Carhartt Detroit",
      price: 110,
      location: "Sevilla",
      img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500",
    },
    {
      id: 5,
      title: "Dr. Martens 1460",
      price: 90,
      location: "Bilbao",
      img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500",
    },
    {
      id: 6,
      title: "Sudadera Nike Vintage",
      price: 55,
      location: "Málaga",
      img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
    },
    {
      id: 7,
      title: "Pantalón Cargo Y2K",
      price: 30,
      location: "Madrid",
      img: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500",
    },
    {
      id: 8,
      title: "Adidas Samba OG",
      price: 85,
      location: "Barcelona",
      img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500",
    },
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 md:py-12 relative">
      <header className="mb-8 md:mb-12">
        {/* Updated Title */}
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4 leading-none text-center lg:text-left">
          VISTE EL{" "}
          <span className="bg-brand px-2 sm:px-4 border-2 border-black shadow-[4px_4px_0px_black] sm:shadow-[6px_6px_0px_black] italic inline-block mt-2 sm:mt-0">
            ARCHIVO.
          </span>
        </h1>
        <CategoryBar />
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 md:gap-10 items-start">
        {/* DESKTOP SIDEBAR: Sticky and visible only on Large screens */}
        <div className="hidden lg:block sticky top-24">
          <FilterSidebar />
        </div>

        {/* MOBILE DRAWER: Full screen overlay when showFilters is true */}
        {showFilters && (
          <div className="fixed inset-0 z-[100] lg:hidden bg-[#f8f9fa] animate-in slide-in-from-bottom duration-300">
            <FilterSidebar isMobile onClose={() => setShowFilters(false)} />
          </div>
        )}

        {/* PRODUCT GRID: Tighter gap on mobile (gap-3) to fit 2 columns comfortably */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} {...p} image={p.img} />
          ))}
        </div>
      </div>

      {/* FLOATING FILTER BUTTON: Sticky at the bottom for mobile only */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 lg:hidden pb-safe">
        <button
          onClick={() => setShowFilters(true)}
          className="bg-black text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full border-2 border-black font-black uppercase flex items-center gap-2 sm:gap-3 shadow-[4px_4px_0px_#00f5d4] sm:shadow-[6px_6px_0px_#00f5d4] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all text-sm sm:text-base whitespace-nowrap"
        >
          <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5 text-brand" />
          Filtros
        </button>
      </div>
    </div>
  );
}
