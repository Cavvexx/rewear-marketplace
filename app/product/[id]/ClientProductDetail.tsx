"use client";

import React, { useState } from "react";
import {
  ShoppingCart,
  MessageCircle,
  Heart,
  Share2,
  ShieldCheck,
  Star,
  ArrowUpRight,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ClientProductDetail({ product }: { product: any }) {
  const [selectedImg, setSelectedImg] = useState(0);
  
  const images = product.images.length > 0 
    ? product.images 
    : ["https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800"];

  const categoryLabels: Record<string, string> = {
    TOPS: "Tops",
    BOTTOMS: "Bottoms", 
    OUTERWEAR: "Outerwear",
    DRESSES: "Dresses",
    SHOES: "Shoes",
    ACCESSORIES: "Accessories",
  };
  const categoryKey = product.category as string;
  const categoryLabel = categoryLabels[categoryKey] || product.category;

  const conditionLabels: Record<string, string> = {
    NEW: "Nuevo",
    LIKE_NEW: "Como Nuevo",
    GOOD: "Bueno",
    FAIR: "Regular",
  };
  const conditionKey = product.condition as string;
  const conditionLabel = conditionLabels[conditionKey] || product.condition;

  const sellerInitials = product.seller.name 
    ? product.seller.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        
        {/* Left: Image Gallery */}
        <div className="space-y-4 sm:space-y-6">
          <div className="neo-card aspect-square overflow-hidden bg-white border-[3px]">
            <img
              src={images[selectedImg]}
              className="w-full h-full object-cover"
              alt={product.title}
            />
          </div>
          <div className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-2 sm:pb-0">
            {images.map((img: string, i: number) => (
              <button
                key={i}
                onClick={() => setSelectedImg(i)}
                className={`w-20 h-20 sm:w-24 sm:h-24 shrink-0 neo-card overflow-hidden border-2 transition-transform ${selectedImg === i ? "border-brand scale-105" : "border-black opacity-60"}`}
              >
                <img
                  src={img}
                  className="w-full h-full object-cover"
                  alt={`Miniatura ${i + 1}`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col gap-6 sm:gap-8">
          <header>
            <div className="flex justify-between items-start mb-4">
              <span className="bg-black text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-md mt-1">
                {categoryLabel} / {conditionLabel}
              </span>
              <div className="flex gap-2">
                <button className="p-2 border-2 border-black rounded-lg hover:bg-brand transition-colors active:translate-y-px">
                  <Heart size={20} className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button className="p-2 border-2 border-black rounded-lg hover:bg-brand transition-colors active:translate-y-px">
                  <Share2 size={20} className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none">
              {product.brand && <span className="text-brand">{product.brand}</span>} {product.title}
            </h1>
          </header>

          {/* Price & Action Box */}
          <div className="neo-card p-5 sm:p-8 bg-white border-[3px] flex flex-col gap-5 sm:gap-6">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] font-black uppercase text-gray-400 mb-0.5 sm:mb-1">
                  Precio Actual
                </p>
                <p className="text-4xl sm:text-5xl font-black italic">€{product.price.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black uppercase text-gray-400 mb-0.5 sm:mb-1">
                  Ubicación
                </p>
                <p className="font-bold text-xs sm:text-base">{product.location}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <Link href={"/checkout"} className="flex-1 flex">
                <Button size="lg" className="h-14 sm:h-16 w-full text-sm sm:text-base">
                  <ShoppingCart className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Comprar Ahora
                </Button>
              </Link>
              <Link href={"/chat"} className="flex-1 flex">
                <Button variant="outline" size="lg" className="h-14 sm:h-16 sm:text-lg w-full">
                  <MessageCircle className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Chat
                </Button>
              </Link>
            </div>
          </div>

          {/* SELLER PROFILE PREVIEW */}
          <Link href={`/seller/${product.seller.name || "user"}`} className="group block">
            <div className="neo-card p-4 sm:p-5 bg-white border-[3px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-brand/5 transition-colors">
              <div className="flex items-center gap-4 sm:gap-5 w-full">
                <div className="relative shrink-0">
                  {product.seller.avatar ? (
                    <img 
                      src={product.seller.avatar} 
                      alt={product.seller.name || "Seller"}
                      className="w-14 h-14 sm:w-16 sm:h-16 border-[3px] border-black rounded-full object-cover shadow-[3px_3px_0px_black] group-hover:translate-x-px group-hover:translate-y-px group-hover:shadow-none transition-all"
                    />
                  ) : (
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-brand border-[3px] border-black rounded-full flex items-center justify-center font-black text-lg sm:text-xl shadow-[3px_3px_0px_black] group-hover:translate-x-px group-hover:translate-y-px group-hover:shadow-none transition-all">
                      {sellerInitials}
                    </div>
                  )}
                  <div className="absolute -bottom-1 -right-1 bg-accent border-2 border-black p-1 rounded-md shadow-[1px_1px_0px_black]">
                    <BadgeCheck size={14} strokeWidth={3} className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-black uppercase text-xs sm:text-sm mb-0.5 group-hover:text-brand transition-colors truncate">
                    {product.seller.name || "Vendedor"}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <div className="flex items-center gap-1 bg-black text-white px-2 py-0.5 rounded text-[10px] shrink-0">
                      <Star size={10} className="fill-brand text-brand" />
                      <span className="font-black">5.0</span>
                    </div>
                    <span className="text-gray-400 font-bold uppercase text-[9px] tracking-tight whitespace-nowrap">
                      (0 reseñas)
                    </span>
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 font-black uppercase text-[10px] italic group-hover:translate-x-1 transition-transform shrink-0">
                Ver Tienda <ArrowUpRight size={14} />
              </div>
            </div>
          </Link>

          {/* Description */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="font-black uppercase text-base sm:text-lg italic border-b-2 border-black pb-2">
              Descripción
            </h3>
            <p className="font-bold text-gray-600 leading-relaxed uppercase text-xs sm:text-sm">
              {product.description}
            </p>
          </div>

          {/* Trust Badge */}
          <div className="bg-brand/10 border-2 border-brand border-dashed p-3 sm:p-4 rounded-xl flex items-start sm:items-center gap-3 sm:gap-4">
            <ShieldCheck className="text-brand w-6 h-6 sm:w-8 sm:h-8 shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <p className="font-black uppercase text-[11px] sm:text-xs leading-tight sm:leading-normal mb-0.5">
                Protección al Comprador Activa
              </p>
              <p className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase leading-snug sm:leading-normal">
                Tu dinero se retiene de forma segura hasta que recibes el artículo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
