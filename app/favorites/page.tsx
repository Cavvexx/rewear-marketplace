"use client"
import React, { useState } from 'react';
import { Trash2, ShoppingCart, ArrowRight, Tag, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FavoritesManifest() {
  const [items, setItems] = useState([
    { id: '001', title: "Vintage Levi's 501", price: 45, size: "32W 30L", seller: "RetroVault", img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300" },
    { id: '002', title: "Nike Air Jordan 1", price: 180, size: "44 EU", seller: "KicksMadrid", img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=300" },
    { id: '003', title: "90s Graphic Tee", price: 25, size: "XL", seller: "Vtg_Arch", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300" },
  ]);

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-12">
      <header className="mb-12 border-b-[4px] border-black pb-8">
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">
          SAVED <span className="bg-accent px-4 border-2 border-black shadow-[6px_6px_0px_black]">ITEMS.</span>
        </h1>
        <div className="flex gap-4 mt-6">
          <span className="text-[10px] font-black uppercase bg-black text-white px-3 py-1 rounded">Queue: {items.length}</span>
          <span className="text-[10px] font-black uppercase border-2 border-black px-3 py-1 rounded italic">Estimated Total: €{items.reduce((acc, curr) => acc + curr.price, 0)}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_350px] gap-12 items-start">
        
        {/* Main List: The Manifest */}
        <div className="space-y-4">
          {items.map((item) => (
            <div 
              key={item.id} 
              className="group neo-card flex items-center gap-6 p-4 bg-white hover:bg-brand/5 transition-colors border-[3px]"
            >
              {/* Product ID & Image */}
              <div className="flex items-center gap-4 w-1/3">
                <span className="text-[10px] font-black uppercase text-gray-400 rotate-180 [writing-mode:vertical-lr]">#{item.id}</span>
                <div className="w-24 h-24 border-2 border-black rounded-lg overflow-hidden shrink-0">
                  <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt="" />
                </div>
                <div>
                  <h3 className="font-black uppercase text-sm italic leading-tight">{item.title}</h3>
                  <p className="text-[9px] font-bold text-gray-400 uppercase mt-1 flex items-center gap-1">
                    <MapPin size={10} /> {item.seller}
                  </p>
                </div>
              </div>

              {/* Technical Specs */}
              <div className="flex-1 grid grid-cols-2 gap-4 border-l-2 border-black/10 pl-6">
                <div>
                  <p className="text-[9px] font-black uppercase text-gray-400 mb-1 flex items-center gap-1"><Tag size={10} /> Spec/Size</p>
                  <p className="font-black text-xs uppercase">{item.size}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase text-gray-400 mb-1 flex items-center gap-1"><Clock size={10} /> Status</p>
                  <p className="font-black text-xs uppercase text-brand">Available</p>
                </div>
              </div>

              {/* Price & Actions */}
              <div className="flex items-center gap-6 border-l-2 border-black/10 pl-6">
                <p className="text-2xl font-black italic">€{item.price}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setItems(items.filter(i => i.id !== item.id))}
                    className="p-3 border-2 border-black rounded-lg hover:bg-red-400 transition-colors shadow-[2px_2px_0px_black] active:shadow-none translate-y-[-2px] active:translate-y-0"
                  >
                    <Trash2 size={18} />
                  </button>
                  <Button variant="default" className="h-12 px-6">
                    <ShoppingCart size={18} className="mr-2" /> Buy
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Summary: The Checkout Prep */}
        <aside className="xl:sticky xl:top-24 space-y-6">
          <div className="neo-card p-8 bg-brand border-[3px] shadow-[8px_8px_0px_black]">
            <h4 className="font-black uppercase italic text-xl mb-6">Quick Checkout</h4>
            <p className="text-[10px] font-bold uppercase mb-8 leading-relaxed">
              Batch processing is available for items from the same seller to save on shipping costs.
            </p>
            <div className="border-t-2 border-black pt-6 space-y-4">
              <div className="flex justify-between font-black uppercase text-xs text-black/60">
                <span>Items Selected</span>
                <span>{items.length}</span>
              </div>
              <div className="flex justify-between font-black uppercase text-lg">
                <span>Subtotal</span>
                <span>€{items.reduce((acc, curr) => acc + curr.price, 0)}</span>
              </div>
            </div>
            <Button className="w-full mt-8 bg-black text-white hover:bg-black/90 h-14">
              Proceed to Batch <ArrowRight className="ml-2" />
            </Button>
          </div>

          <div className="p-4 border-2 border-dashed border-black rounded-xl text-[10px] font-black uppercase text-center bg-white">
            Items in wishlist are not reserved. 
            <br />
            Buy now to secure your gem.
          </div>
        </aside>
      </div>
    </div>
  );
}