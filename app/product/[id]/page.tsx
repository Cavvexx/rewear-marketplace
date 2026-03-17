"use client"
import React, { useState } from 'react';
import { ShoppingCart, MessageCircle, Heart, Share2, ShieldCheck } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function ProductDetail() {
  const [selectedImg, setSelectedImg] = useState(0);
  const images = [
    "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800",
    "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=800"
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left: Image Gallery */}
        <div className="space-y-6">
          <div className="neo-card aspect-square overflow-hidden bg-white border-[3px]">
            <img src={images[selectedImg]} className="w-full h-full object-cover" alt="Product" />
          </div>
          <div className="flex gap-4">
            {images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setSelectedImg(i)}
                className={`w-24 h-24 neo-card overflow-hidden border-2 transition-transform ${selectedImg === i ? 'border-brand scale-105' : 'border-black opacity-60'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt="Thumbnail" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col gap-8">
          <header>
            <div className="flex justify-between items-start mb-4">
              <span className="bg-black text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-md">Vintage / Denim</span>
              <div className="flex gap-2">
                <button className="p-2 border-2 border-black rounded-lg hover:bg-brand transition-colors"><Heart size={20}/></button>
                <button className="p-2 border-2 border-black rounded-lg hover:bg-brand transition-colors"><Share2 size={20}/></button>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none">
              Vintage <span className="text-brand">Levi's</span> 501
            </h1>
          </header>

          <div className="neo-card p-8 bg-white border-[3px] flex flex-col gap-6">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Current Price</p>
                <p className="text-5xl font-black italic">€45.00</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Location</p>
                <p className="font-bold">Madrid, Spain</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button size="lg" className="h-16 text-lg"><ShoppingCart className="mr-2" /> Buy Now</Button>
              <Button variant="outline" size="lg" className="h-16 text-lg"><MessageCircle className="mr-2" /> Chat</Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-black uppercase text-lg italic border-b-2 border-black pb-2">Description</h3>
            <p className="font-bold text-gray-600 leading-relaxed uppercase text-sm">
              Original 90s fit. Straight leg, button fly. Perfectly worn in with a natural fade. 
              Sourced from a vintage archive in Berlin. No stains or tears.
            </p>
          </div>

          {/* Trust Badge */}
          <div className="bg-brand/10 border-2 border-brand border-dashed p-4 rounded-xl flex items-center gap-4">
            <ShieldCheck className="text-brand w-8 h-8" />
            <div>
              <p className="font-black uppercase text-xs">Buyer Protection Active</p>
              <p className="text-[10px] font-bold text-gray-500 uppercase">Your money is held safely until you receive the item.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}