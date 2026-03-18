"use client";

import React, { useState } from "react";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import CategoryBar from "@/components/CategoryBar";
import { SlidersHorizontal } from "lucide-react";

export default function ClientHome({ products }: { products: any[] }) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 md:py-12 relative">
      <header className="mb-8 md:mb-12">
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4 leading-none text-center lg:text-left">
          VISTE EL{" "}
          <span className="bg-brand px-2 sm:px-4 border-2 border-black shadow-[4px_4px_0px_black] sm:shadow-[6px_6px_0px_black] italic inline-block mt-2 sm:mt-0">
            ARCHIVO.
          </span>
        </h1>
        <CategoryBar />
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 md:gap-10 items-start">
        <div className="hidden lg:block sticky top-24">
          <FilterSidebar />
        </div>

        {showFilters && (
          <div className="fixed inset-0 z-[100] lg:hidden bg-[#f8f9fa] animate-in slide-in-from-bottom duration-300">
            <FilterSidebar isMobile onClose={() => setShowFilters(false)} />
          </div>
        )}

    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {products.length === 0 ? (
            <div className="col-span-full text-center py-12 border-[3px] border-black border-dashed bg-white">
              <p className="text-xl font-black uppercase">No hay productos aún</p>
              <p className="text-gray-500 font-bold mt-2 uppercase text-xs">Sé el primero en publicar</p>
            </div>
          ) : (
            products.map((p) => (
              <ProductCard 
                key={p.id} 
                id={p.id} 
                title={p.title} 
                price={p.price} 
                location={p.location}
                images={p.images}
                status={p.status}
              />
            ))
          )}
        </div>
      </div>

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
