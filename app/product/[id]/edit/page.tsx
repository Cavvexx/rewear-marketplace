"use client"

import React, { useState } from 'react';
import { Camera, Trash2, Save, ArrowLeft, Info, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function EditProduct() {
  // In a real app, you'd fetch this data based on the ID
  const [formData, setFormData] = useState({
    title: "Vintage Levi's 501",
    price: "45",
    description: "Original 90s fit. Straight leg, button fly. Perfectly worn in with a natural fade.",
    category: "Denim"
  });

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Header with Back Button */}
      <header className="mb-12 flex items-center justify-between">
        <div>
          <Link href="/profile" className="flex items-center gap-2 text-[10px] font-black uppercase mb-4 hover:text-brand transition-colors">
            <ArrowLeft size={14} /> Back to Inventory
          </Link>
          <h1 className="text-5xl font-black uppercase italic tracking-tighter">
            Edit <span className="bg-brand px-3 border-2 border-black shadow-[4px_4px_0px_black]">Asset.</span>
          </h1>
        </div>
        <div className="hidden md:block">
           <p className="text-[10px] font-black uppercase text-gray-400 text-right">Asset ID</p>
           <p className="font-mono font-bold text-sm">#REW-501-992</p>
        </div>
      </header>

      <form className="space-y-12">
        {/* Photo Management */}
        <section className="space-y-4">
          <label className="font-black uppercase text-sm">Update Media</label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {/* Existing Photo */}
            <div className="relative aspect-square neo-card overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=300" className="w-full h-full object-cover" />
              <button className="absolute inset-0 bg-red-500/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Trash2 className="text-white" size={24} />
              </button>
            </div>
            {/* Add New Slot */}
            <div className="aspect-square border-4 border-dashed border-black rounded-2xl flex flex-col items-center justify-center bg-gray-50 hover:bg-brand/10 cursor-pointer transition-colors group">
              <Camera className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-black uppercase">Add Photo</span>
            </div>
          </div>
        </section>

        {/* Core Details */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <label className="font-black uppercase text-sm">Asset Title</label>
            <Input 
              value={formData.title} 
              onChange={(e) => setFormData({...formData, title: e.target.value})} 
            />
          </div>
          <div className="space-y-4">
            <label className="font-black uppercase text-sm">Price (€)</label>
            <Input 
              type="number" 
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
            />
          </div>
          <div className="space-y-4 md:col-span-2">
            <label className="font-black uppercase text-sm">Manifest Description</label>
            <textarea 
              className="w-full h-32 border-2 border-black rounded-xl p-4 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_#00f5d4] transition-all"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>
        </section>

        {/* Warning Zone */}
        <section className="neo-card p-6 bg-red-50 border-2 border-red-200">
          <div className="flex items-start gap-4">
            <AlertTriangle className="shrink-0 mt-1 text-red-500" />
            <div className="flex-1">
              <p className="font-black uppercase text-sm text-red-600">Danger Zone</p>
              <p className="text-[10px] font-bold uppercase text-red-500/60 mb-4">Deleting this asset is permanent and cannot be undone.</p>
              <Button variant="outline" className="border-red-500 text-red-600 hover:bg-red-500 hover:text-white h-9 text-[10px]">
                Archive Listing
              </Button>
            </div>
          </div>
        </section>

        {/* Footer Actions */}
        <footer className="flex flex-col md:flex-row justify-between gap-4 border-t-2 border-black pt-8">
          <div className="flex items-center gap-2 text-gray-400">
             <Info size={16} />
             <p className="text-[10px] font-black uppercase">Edited 2 minutes ago</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="px-8">Cancel</Button>
            <Button className="px-12 flex items-center gap-2">
              <Save size={18} /> Update Gem
            </Button>
          </div>
        </footer>
      </form>
    </div>
  );
}