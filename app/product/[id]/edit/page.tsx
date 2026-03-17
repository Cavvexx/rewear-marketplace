"use client"
import React, { useState } from 'react';
import { Camera, Trash2, Save, ArrowLeft, Info, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function EditProduct() {
  // In a real app, you'd fetch this data based on the ID
  const [formData, setFormData] = useState({
    title: "Levi's 501 Vintage",
    price: "45",
    description: "Ajuste original de los 90. Pierna recta, bragueta de botones. Perfectamente desgastado con un fade natural.",
    category: "Denim"
  });

  return (
    // Responsive padding added
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-16">
      {/* Header with Back Button */}
      <header className="mb-8 md:mb-12 flex items-center justify-between">
        <div>
          <Link href="/profile" className="flex items-center gap-2 text-[10px] md:text-xs font-black uppercase mb-4 hover:text-brand transition-colors w-fit">
            <ArrowLeft size={14} /> Volver al Inventario
          </Link>
          {/* Text scales down, inline-block on span prevents shadow clipping on wrap */}
          <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter">
            Editar <span className="bg-brand px-2 sm:px-3 border-2 border-black shadow-[4px_4px_0px_black] inline-block mt-2 sm:mt-0">Artículo.</span>
          </h1>
        </div>
        <div className="hidden md:block text-right">
           <p className="text-[10px] font-black uppercase text-gray-400">ID del Artículo</p>
           <p className="font-mono font-bold text-sm">#REW-501-992</p>
        </div>
      </header>

      <form className="space-y-8 md:space-y-12">
        {/* Photo Management */}
        <section className="space-y-3 sm:space-y-4">
          <label className="font-black uppercase text-xs sm:text-sm">Actualizar Fotos</label>
          {/* Grid shifts to 3 columns on small screens, 5 on medium+ */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
            {/* Existing Photo */}
            <div className="relative aspect-square neo-card overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=300" className="w-full h-full object-cover" alt="Product" />
              {/* Added active:opacity-100 so mobile users can tap to reveal the delete button */}
              <button type="button" className="absolute inset-0 bg-red-500/80 opacity-0 group-hover:opacity-100 active:opacity-100 flex items-center justify-center transition-opacity">
                <Trash2 className="text-white" size={24} />
              </button>
            </div>
            {/* Add New Slot */}
            <div className="aspect-square border-4 border-dashed border-black rounded-2xl flex flex-col items-center justify-center bg-gray-50 hover:bg-brand/10 cursor-pointer transition-colors group">
              <Camera className="w-6 h-6 sm:w-8 sm:h-8 mb-1 sm:mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-[9px] sm:text-[10px] font-black uppercase text-center px-1">Añadir Foto</span>
            </div>
          </div>
        </section>

        {/* Core Details */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          <div className="space-y-2 sm:space-y-4">
            <label className="font-black uppercase text-xs sm:text-sm">Título del Artículo</label>
            <Input 
              className="h-10 sm:h-12"
              value={formData.title} 
              onChange={(e) => setFormData({...formData, title: e.target.value})} 
            />
          </div>
          <div className="space-y-2 sm:space-y-4">
            <label className="font-black uppercase text-xs sm:text-sm">Precio (€)</label>
            <Input 
              type="number" 
              className="h-10 sm:h-12"
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
            />
          </div>
          <div className="space-y-2 sm:space-y-4 md:col-span-2">
            <label className="font-black uppercase text-xs sm:text-sm">Descripción</label>
            <textarea 
              className="w-full h-28 sm:h-32 border-2 border-black rounded-xl p-3 sm:p-4 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_#00f5d4] transition-all resize-y text-sm sm:text-base"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>
        </section>

        {/* Warning Zone */}
        <section className="neo-card p-4 sm:p-6 bg-red-50 border-2 border-red-200">
          <div className="flex items-start gap-3 sm:gap-4">
            <AlertTriangle className="shrink-0 mt-0.5 sm:mt-1 text-red-500 w-5 h-5 sm:w-6 sm:h-6" />
            <div className="flex-1">
              <p className="font-black uppercase text-xs sm:text-sm text-red-600">Zona de Peligro</p>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase text-red-500/60 mb-3 sm:mb-4 leading-tight sm:leading-normal">Eliminar este artículo es permanente y no se puede deshacer.</p>
              <Button type="button" variant="outline" className="w-full sm:w-auto border-red-500 text-red-600 hover:bg-red-500 hover:text-white h-9 sm:h-10 text-[10px] sm:text-xs">
                Archivar Anuncio
              </Button>
            </div>
          </div>
        </section>

        {/* Footer Actions */}
        {/* Changed to column layout on mobile to stack the info text and buttons properly */}
        <footer className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6 md:gap-4 border-t-2 border-black pt-6 md:pt-8">
          <div className="flex items-center gap-2 text-gray-400 w-full justify-center md:justify-start">
             <Info size={16} className="shrink-0" />
             <p className="text-[9px] sm:text-[10px] font-black uppercase text-center md:text-left">Editado hace 2 minutos</p>
          </div>
          {/* Stacked buttons on mobile */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full md:w-auto">
            <Button type="button" variant="outline" className="w-full sm:w-auto px-8 h-12">Cancelar</Button>
            <Button type="submit" className="w-full sm:w-auto px-8 md:px-12 h-12 flex items-center justify-center gap-2">
              <Save size={18} /> Actualizar
            </Button>
          </div>
        </footer>
      </form>
    </div>
  );
}