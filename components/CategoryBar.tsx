"use client"
import React, { useState } from 'react';
import { 
  Laptop, 
  Shirt, 
  Watch, 
  Gamepad2, 
  Bike, 
  Zap, 
  Sparkles 
} from "lucide-react";

// Translated categories for the marketplace
const categories = [
  { id: 'all', name: 'Todo', icon: Sparkles },
  { id: 'tech', name: 'Electrónica', icon: Laptop },
  { id: 'fashion', name: 'Ropa Vintage', icon: Shirt },
  { id: 'jewelry', name: 'Accesorios', icon: Watch },
  { id: 'gaming', name: 'Juegos Retro', icon: Gamepad2 },
  { id: 'sports', name: 'Deportes', icon: Bike },
  { id: 'misc', name: 'Otros', icon: Zap },
];

export default function CategoryBar() {
  const [active, setActive] = useState('all');

  return (
    /* Note: Ensure you have a 'no-scrollbar' utility in your global CSS to hide the default scrollbar */
    <nav className="w-full overflow-x-auto no-scrollbar py-4 -mx-2 px-2">
      {/* Reduced gap on mobile (gap-3) and scaled up for larger screens (sm:gap-4) */}
      <div className="flex gap-3 sm:gap-4 min-w-max px-2">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = active === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`
                flex items-center gap-2 sm:gap-3 px-4 py-2 sm:px-6 sm:py-3 rounded-xl border-2 border-black 
                font-black uppercase italic text-xs tracking-tighter transition-all
                active:translate-x-[2px] active:translate-y-[2px] active:shadow-none
                ${isActive 
                  ? 'bg-brand shadow-[4px_4px_0px_black] translate-x-[-2px] translate-y-[-2px]' 
                  : 'bg-white shadow-[2px_2px_0px_black] hover:bg-gray-50'
                }
              `}
            >
              {/* Shrunk the icon slightly on mobile to save horizontal space */}
              <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={2.5} />
              {cat.name}
            </button>
          );
        })}
      </div>
    </nav>
  );
}