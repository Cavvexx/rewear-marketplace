"use client"
import React, { useState, useTransition, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { 
  Sparkles, 
  Shirt, 
  Briefcase, 
  Layers, 
  Gem, 
  Footprints, 
  Watch,
  Grid3X3
} from "lucide-react";

const categories: { id: string; name: string; icon: React.ElementType }[] = [
  { id: 'all', name: 'Todo', icon: Grid3X3 },
  { id: 'TOPS', name: 'Tops', icon: Shirt },
  { id: 'BOTTOMS', name: 'Pantalones', icon: Briefcase },
  { id: 'OUTERWEAR', name: 'Abrigos', icon: Layers },
  { id: 'DRESSES', name: 'Vestidos', icon: Gem },
  { id: 'SHOES', name: 'Zapatos', icon: Footprints },
  { id: 'ACCESSORIES', name: 'Accesorios', icon: Watch },
];

export default function CategoryBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const isUpdatingRef = useRef(false);
  
  const activeCategory = searchParams.get('category') || 'all';

  const handleCategoryClick = (catId: string) => {
    if (isUpdatingRef.current) return;
    isUpdatingRef.current = true;

    const params = new URLSearchParams();
    
    // Preserve search query
    const searchQuery = searchParams.get('q');
    if (searchQuery) params.set('q', searchQuery);
    
    // Preserve price filters
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    
    if (catId !== 'all') {
      params.set('category', catId);
    }
    
    startTransition(() => {
      router.push(`/?${params.toString()}`, { scroll: false });
    });

    setTimeout(() => {
      isUpdatingRef.current = false;
    }, 100);
  };

  return (
    <nav className="w-full overflow-x-auto no-scrollbar py-4 -mx-2 px-2">
      <div className="flex gap-3 sm:gap-4 min-w-max px-2">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              disabled={isPending}
              className={`
                flex items-center gap-2 sm:gap-3 px-4 py-2 sm:px-6 sm:py-3 rounded-xl border-2 border-black 
                font-black uppercase italic text-xs tracking-tighter transition-all
                active:translate-x-[2px] active:translate-y-[2px] active:shadow-none
                disabled:opacity-50 disabled:cursor-not-allowed
                ${isActive 
                  ? 'bg-brand shadow-[4px_4px_0px_black] translate-x-[-2px] translate-y-[-2px]' 
                  : 'bg-white shadow-[2px_2px_0px_black] hover:bg-gray-50'
                }
              `}
            >
              <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={2.5} />
              {cat.name}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
