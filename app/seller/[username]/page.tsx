"use client"
import React from 'react';
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { BadgeCheck, Star, MessageSquare, Share2, MapPin } from "lucide-react";

export default function SellerProfile() {
  const sellerItems = [
    { id: 10, title: "Vintage Walkman", price: 85, location: "Madrid", img: "https://images.unsplash.com/photo-1611001716885-b3402558a62b?w=500" },
    { id: 11, title: "90s Windbreaker", price: 40, location: "Madrid", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500" },
    { id: 12, title: "Retro Sunglasses", price: 25, location: "Madrid", img: "https://images.unsplash.com/photo-1511499767390-90342f16b147?w=500" },
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-12">
      {/* SELLER HEADER CARD */}
      <section className="neo-card bg-white p-8 md:p-12 mb-16 border-[3px] flex flex-col md:flex-row gap-10 items-center">
        {/* Profile Avatar */}
        <div className="relative">
          <div className="w-32 h-32 md:w-40 md:h-40 bg-brand border-[4px] border-black rounded-full flex items-center justify-center text-5xl font-black shadow-[6px_6px_0px_black]">
            RV
          </div>
          <div className="absolute -bottom-2 -right-2 bg-accent border-2 border-black p-2 rounded-lg shadow-[2px_2px_0px_black]" title="Top Seller">
            <BadgeCheck size={24} />
          </div>
        </div>

        {/* Seller Info */}
        <div className="flex-1 text-center md:text-left space-y-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <h1 className="text-5xl font-black uppercase italic tracking-tighter">RetroVault_ES</h1>
            <div className="flex items-center justify-center md:justify-start gap-2 bg-black text-white px-3 py-1 rounded-md self-center md:self-auto">
              <Star size={14} className="fill-brand text-brand" />
              <span className="text-xs font-black uppercase">5.0 (142 Reviews)</span>
            </div>
          </div>
          
          <div className="flex items-center justify-center md:justify-start gap-4 text-gray-400 font-bold uppercase text-xs tracking-widest">
            <span className="flex items-center gap-1"><MapPin size={14}/> Madrid, Spain</span>
            <span>Joined 2024</span>
          </div>

          <p className="max-w-xl text-sm font-bold text-gray-600 uppercase leading-relaxed">
            Curated archive of 80s and 90s tech and apparel. Everything is authenticated and shipped within 24 hours. No lowball offers.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 w-full md:w-auto">
          <Button size="lg" className="h-14 px-10"><MessageSquare className="mr-2"/> Contact Seller</Button>
          <Button variant="outline" size="sm" className="h-10 border-2"><Share2 className="mr-2"/> Share Profile</Button>
        </div>
      </section>

      {/* FILTER TABS */}
      <div className="flex items-center justify-between mb-8 border-b-4 border-black pb-4">
        <div className="flex gap-8">
          <button className="font-black uppercase italic text-2xl border-b-4 border-brand -mb-[20px] pb-4">Items (12)</button>
          <button className="font-black uppercase italic text-2xl text-gray-300 hover:text-black transition-colors pb-4">Reviews</button>
        </div>
        <p className="hidden md:block text-xs font-black uppercase text-gray-400">Sort: Recently Added</p>
      </div>

      {/* SELLER INVENTORY GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
        {sellerItems.map((p) => (
          <ProductCard 
            key={p.id} 
            {...p} 
            image={p.img} 
          />
        ))}
      </div>

      {/* SOLD HISTORY TEASER */}
      <section className="mt-24">
        <h3 className="font-black uppercase italic text-xl mb-8 opacity-40 italic flex items-center gap-4">
          Recently Sold Archive <div className="h-[2px] flex-1 bg-black/10" />
        </h3>
        <div className="grid grid-cols-4 md:grid-cols-6 gap-4 opacity-30 grayscale pointer-events-none select-none">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="neo-card aspect-square bg-gray-200 border-2" />
          ))}
        </div>
      </section>
    </div>
  );
}