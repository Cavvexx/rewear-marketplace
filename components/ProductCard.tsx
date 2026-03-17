"use client"
import React, { useState } from 'react';
import { Heart, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function ProductCard({ id, title, price, images, location }: any) {
  const [isFavorite, setIsFavorite] = useState(false);
  
  // Safely check if images array exists and has at least one image
  const displayImage = (images && images.length > 0) 
    ? images[0] 
    : "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500"; // Fallback only if DB has no image

  return (
    <div className="group neo-card flex flex-col overflow-hidden bg-white border-[3px] border-black h-full relative">
      <button 
        onClick={(e) => {
          e.preventDefault();
          setIsFavorite(!isFavorite);
        }}
        className={`absolute top-2 right-2 z-10 p-2 border-2 border-black rounded-lg transition-all shadow-[2px_2px_0px_black] active:shadow-none active:translate-x-[1px] active:translate-y-[1px]
          ${isFavorite ? 'bg-brand text-black' : 'bg-white hover:bg-brand/20'}
        `}
      >
        <Heart size={16} fill={isFavorite ? "currentColor" : "none"} strokeWidth={2.5} />
      </button>

      <Link href={`/product/${id}`} className="flex flex-col h-full">
        <div className="h-48 sm:h-64 relative overflow-hidden bg-gray-100 border-b-[3px] border-black">
          <img 
            src={displayImage} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
          />
          <div className="absolute bottom-2 left-2 bg-accent border-2 border-black px-2 py-1 font-black text-[10px] sm:text-xs shadow-[2px_2px_0px_black]">
            €{Number(price).toFixed(2)}
          </div>
        </div>

        <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between">
          <div className="mb-2">
            <h3 className="font-black uppercase text-[10px] sm:text-sm leading-tight group-hover:text-brand transition-colors line-clamp-1">
              {title}
            </h3>
            <div className="flex items-center gap-1 mt-1 sm:mt-2 text-gray-400">
              <MapPin size={10} />
              <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest truncate">
                {location}
              </span>
            </div>
          </div>

          <div className="w-full py-2 bg-black text-white text-[8px] sm:text-[10px] font-black uppercase rounded-md border-2 border-black text-center group-hover:shadow-[3px_3px_0px_var(--color-brand)] transition-all">
            Ver Producto
          </div>
        </div>
      </Link>
    </div>
  );
}