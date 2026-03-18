"use client"
import React, { useState, useTransition, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { X, SlidersHorizontal, MapPin } from "lucide-react";

export default function FilterSidebar({ isMobile, onClose }: { isMobile?: boolean, onClose?: () => void }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  
  const [range, setRange] = useState(() => [
    searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : 1,
    searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : 500
  ]);

  const updateURL = () => {
    const params = new URLSearchParams();
    
    // Preserve search query
    const searchQuery = searchParams.get('q');
    if (searchQuery) params.set('q', searchQuery);
    
    const currentCategory = searchParams.get('category');
    if (currentCategory) params.set('category', currentCategory);
    
    if (range[0] > 10) params.set('minPrice', range[0].toString());
    if (range[1] < 500) params.set('maxPrice', range[1].toString());
    
    startTransition(() => {
      router.push(`/?${params.toString()}`, { scroll: false });
    });
  };

  const handleMinChange = (value: number) => {
    setRange([Math.min(value, range[1] - 10), range[1]]);
  };

  const handleMaxChange = (value: number) => {
    setRange([range[0], Math.max(value, range[0] + 10)]);
  };

  const clearFilters = () => {
    setRange([1, 500]);
    startTransition(() => {
      router.push('/', { scroll: false });
    });
    onClose?.();
  };

  return (
    <aside className={`
      w-full flex flex-col gap-8 p-6 
      ${isMobile ? 'h-full overflow-y-auto bg-[#f8f9fa]' : 'lg:w-[280px] bg-white border-2 border-black shadow-[6px_6px_0px_black] rounded-xl lg:sticky lg:top-24'}
    `}>
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b-2 border-black">
        <h2 className="flex items-center gap-2 font-black uppercase italic text-xl">
          <SlidersHorizontal className="w-5 h-5" /> Filtros
        </h2>
        {isMobile && (
          <button 
            onClick={onClose} 
            className="p-2 border-2 border-black rounded-lg bg-accent shadow-[2px_2px_0px_black] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            aria-label="Cerrar filtros"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Location Filter */}
      <div className="space-y-4">
        <span className="font-black uppercase text-xs tracking-wider">Ubicación</span>
        <div className="relative">
          <Input placeholder="Madrid, España" className="pl-10" />
          <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-brand" />
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <span className="font-black uppercase text-xs tracking-wider">Rango de Precio</span>
          <span className="bg-brand border-2 border-black px-2 py-1 rounded-md font-black text-[10px]">
            €{range[0]} - €{range[1]}
          </span>
        </div>
        
        <div className="relative h-10 flex items-center">
          <div className="absolute w-full h-2 bg-gray-200 border-2 border-black rounded-full" />
          <input 
            type="range" min="0" max="1000" value={range[0]} 
            onChange={(e) => handleMinChange(Number(e.target.value))}
            onMouseUp={updateURL}
            onTouchEnd={updateURL}
            className="absolute w-full appearance-none bg-transparent pointer-events-none z-30 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-black [&::-webkit-slider-thumb]:shadow-[2px_2px_0px_black] cursor-pointer" 
          />
          <input 
            type="range" min="0" max="1000" value={range[1]} 
            onChange={(e) => handleMaxChange(Number(e.target.value))}
            onMouseUp={updateURL}
            onTouchEnd={updateURL}
            className="absolute w-full appearance-none bg-transparent pointer-events-none z-30 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-black [&::-webkit-slider-thumb]:shadow-[2px_2px_0px_black] cursor-pointer" 
          />
        </div>
      </div>

      {/* Condition Filter */}
      <div className="space-y-4 pt-4 border-t-2 border-black/5">
        <span className="font-black uppercase text-xs tracking-wider">Estado</span>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" size="sm">Nuevo</Button>
          <Button variant="outline" size="sm">Usado</Button>
        </div>
      </div>

      {/* Clear Button */}
      <div className="pt-4 mt-auto">
        <Button 
          variant="outline" 
          className="w-full" 
          onClick={clearFilters}
          disabled={isPending}
        >
          {isPending ? 'Limpiando...' : 'Limpiar Filtros'}
        </Button>
      </div>
    </aside>
  );
}
