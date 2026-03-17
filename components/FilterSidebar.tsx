"use client"
import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { X, SlidersHorizontal, MapPin } from "lucide-react";

export default function FilterSidebar({ isMobile, onClose }: { isMobile?: boolean, onClose?: () => void }) {
  const [range, setRange] = useState([10, 500]);

  return (
    <aside className={`
      w-full flex flex-col gap-8 p-6 
      ${isMobile ? 'h-full overflow-y-auto' : 'lg:w-72 neo-card lg:sticky lg:top-24'}
    `}>
      <div className="flex items-center justify-between pb-4 border-b-2 border-black">
        <h2 className="flex items-center gap-2 font-black uppercase italic text-xl">
          <SlidersHorizontal className="w-5 h-5" /> Filters
        </h2>
        {isMobile && (
          <button onClick={onClose} className="p-2 border-2 border-black rounded-lg bg-accent shadow-[2px_2px_0px_black]">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Location */}
      <div className="space-y-4">
        <span className="font-black uppercase text-xs">Location</span>
        <div className="relative">
          <Input placeholder="Madrid, ES" className="pl-10" />
          <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-brand" />
        </div>
      </div>

      {/* Price Range Slider (Native Dual) */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <span className="font-black uppercase text-xs">Price Range</span>
          <span className="bg-brand border-2 border-black px-2 py-1 rounded-md font-black text-[10px]">
            €{range[0]} - €{range[1]}
          </span>
        </div>
        <div className="relative h-10 flex items-center">
          <div className="absolute w-full h-2 bg-gray-200 border-2 border-black rounded-full" />
          <input 
            type="range" min="0" max="1000" value={range[0]} 
            onChange={(e) => setRange([Math.min(Number(e.target.value), range[1]-10), range[1]])}
            className="absolute w-full appearance-none bg-transparent pointer-events-none z-30 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-black [&::-webkit-slider-thumb]:shadow-[2px_2px_0px_black]" 
          />
          <input 
            type="range" min="0" max="1000" value={range[1]} 
            onChange={(e) => setRange([range[0], Math.max(Number(e.target.value), range[0]+10)])}
            className="absolute w-full appearance-none bg-transparent pointer-events-none z-30 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-black [&::-webkit-slider-thumb]:shadow-[2px_2px_0px_black]" 
          />
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t-2 border-black/5">
        <span className="font-black uppercase text-xs">Condition</span>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" className="bg-brand">New</Button>
          <Button variant="outline" size="sm">Used</Button>
        </div>
      </div>

      <Button className="w-full" onClick={onClose}>Apply Filters</Button>
    </aside>
  );
}