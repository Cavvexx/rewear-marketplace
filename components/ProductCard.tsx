"use client";

import React, { useState } from "react";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function ProductCard({
  id,
  title,
  price,
  image,
  location,
}: any) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="group neo-card flex flex-col overflow-hidden bg-white border-[3px] border-black h-full relative">
      {/* FAVORITE BUTTON - Pinned to the top right */}
      <button
        onClick={(e) => {
          e.preventDefault();
          setIsFavorite(!isFavorite);
        }}
        className={`absolute top-3 right-3 z-10 p-2 border-2 border-black rounded-lg transition-all shadow-[2px_2px_0px_black] active:shadow-none active:translate-x-[1px] active:translate-y-[1px]
          ${isFavorite ? "bg-brand text-black" : "bg-white text-black hover:bg-brand/20"}
        `}
      >
        <Heart
          size={18}
          fill={isFavorite ? "currentColor" : "none"}
          strokeWidth={2.5}
        />
      </button>

      {/* Image Container */}
      <Link href={"/product/1"} className="h-64 relative overflow-hidden bg-gray-100 border-b-[3px] border-black">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Price Tag Sticker */}
        <div className="absolute top-3 left-3 -rotate-3 group-hover:rotate-0 transition-transform duration-300">
          <div className="bg-brand border-2 border-black px-3 py-1 font-black text-sm shadow-[3px_3px_0px_black]">
            €{price}
          </div>
        </div>

        {/* Condition Detail */}
        <div className="absolute bottom-3 right-3">
          <span className="bg-white border-2 border-black px-2 py-1 text-[9px] font-black uppercase tracking-widest shadow-[2px_2px_0px_black]">
            #SEC-{id.toString().padStart(3, "0")}
          </span>
        </div>
      </Link>

      {/* Content Area */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-white">
        <div className="mb-4">
          <h3 className="font-black uppercase text-sm leading-tight group-hover:text-brand transition-colors line-clamp-2">
            {title}
          </h3>
          <div className="flex items-center gap-1.5 mt-2">
            <div className="w-2 h-2 rounded-full bg-brand border border-black animate-pulse" />
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
              {location}
            </span>
          </div>
        </div>

        {/* Quick Action Button */}
        <Link href={"/product/1"} className="w-full flex-1 ">
          <button className="w-full py-2.5 bg-black text-white text-[10px] font-black uppercase rounded-lg border-2 border-black shadow-[4px_4px_0px_var(--color-brand)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
            View Product
          </button>
        </Link>
      </div>
    </div>
  );
}
