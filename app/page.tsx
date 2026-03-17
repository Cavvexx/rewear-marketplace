"use client"
import React, { useState } from 'react';
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import CategoryBar from "@/components/CategoryBar";
import { SlidersHorizontal } from "lucide-react";

export default function Home() {
  const [showFilters, setShowFilters] = useState(false);

  const products = [
    { id: 1, title: "Vintage Levi's 501", price: 45, location: "Madrid", img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500" },
    { id: 2, title: "Nike Air Jordan 1", price: 180, location: "Barcelona", img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500" },
    { id: 3, title: "90s Graphic Tee", price: 25, location: "Valencia", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
    { id: 4, title: "Carhartt Jacket", price: 85, location: "Sevilla", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500" },
    { id: 5, title: "Casio Vintage Watch", price: 30, location: "Bilbao", img: "https://images.unsplash.com/photo-1524592091214-8c2ca07896f6?w=500" },
    { id: 6, title: "Retro Walkman", price: 65, location: "Malaga", img: "https://images.unsplash.com/photo-1611001716885-b3402558a62b?w=500" },
    { id: 7, title: "Polaroid Camera", price: 50, location: "Madrid", img: "https://images.unsplash.com/photo-1526170315873-3a98618bb05a?w=500" },
    { id: 8, title: "Vintage Skateboard", price: 120, location: "Barcelona", img: "https://images.unsplash.com/photo-1520156584141-24bd237595c9?w=500" },
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-12 relative">
      <header className="mb-12">
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4 leading-none text-center lg:text-left">
          FIND <span className="bg-brand px-4 border-2 border-black shadow-[6px_6px_0px_black] italic">GEMS.</span>
        </h1>
        <CategoryBar />
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 items-start">
        
        {/* DESKTOP SIDEBAR: Sticky and visible only on Large screens */}
        <div className="hidden lg:block">
          <FilterSidebar />
        </div>

        {/* MOBILE DRAWER: Full screen overlay when showFilters is true */}
        {showFilters && (
          <div className="fixed inset-0 z-[100] lg:hidden bg-[#f8f9fa] animate-in slide-in-from-bottom duration-300">
            <FilterSidebar isMobile onClose={() => setShowFilters(false)} />
          </div>
        )}

        {/* PRODUCT GRID: 2 cols on mobile, 4 on XL desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} {...p} image={p.img} />
          ))}
        </div>
      </div>

      {/* FLOATING FILTER BUTTON: Sticky at the bottom for mobile only */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 lg:hidden">
        <button 
          onClick={() => setShowFilters(true)}
          className="bg-black text-white px-8 py-4 rounded-full border-2 border-black font-black uppercase flex items-center gap-3 shadow-[6px_6px_0px_#00f5d4] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        >
          <SlidersHorizontal className="w-5 h-5 text-brand" />
          Filters
        </button>
      </div>
    </div>
  );
}