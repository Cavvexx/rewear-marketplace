"use client"
import { Package, Heart, Settings, ShoppingBag, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProfilePage() {
  return (
    // Scaled down padding and spacing for mobile
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8 md:space-y-12">
      
      {/* Profile Header */}
      <section className="flex flex-col md:flex-row items-center gap-6 md:gap-8 bg-white border-2 md:border-[3px] border-black p-6 md:p-10 rounded-2xl shadow-[4px_4px_0px_black] md:shadow-[8px_8px_0px_black]">
        {/* Avatar scales down on mobile */}
        <div className="w-24 h-24 md:w-32 md:h-32 bg-brand border-2 md:border-[3px] border-black rounded-full flex items-center justify-center text-4xl md:text-5xl font-black shadow-[4px_4px_0px_black] shrink-0">
          A
        </div>
        
        <div className="text-center md:text-left flex-1">
          <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-3 md:mb-4">
            Alex Gómez
          </h2>
          <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
            <span className="text-[10px] md:text-xs font-black uppercase bg-black text-white px-3 py-1.5 rounded-md">
              12 Ventas
            </span>
            <span className="text-[10px] md:text-xs font-black uppercase bg-accent border-2 border-black px-3 py-1.5 rounded-md shadow-[2px_2px_0px_black]">
              ⭐ 5.0 (28 Reseñas)
            </span>
          </div>
        </div>
        
        {/* Fixed Link nesting with asChild */}
        <Button variant="outline" className="w-full md:w-auto h-12 px-6">
          <Link href="/profile/edit" className="flex items-center">
            <Settings className="mr-2 w-5 h-5" /> Editar Perfil
          </Link>
        </Button>
      </section>

      {/* Tabs / Navigation */}
      {/* Ensures it can be swiped horizontally on small screens */}
      <div className="flex gap-2 sm:gap-4 border-b-2 border-black pb-4 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
        {["Mis Anuncios", "Vendidos", "Compras", "Favoritos"].map((tab, i) => (
          <button
            key={tab}
            className={`px-5 py-2 sm:px-6 sm:py-2.5 rounded-full border-2 border-black font-black uppercase text-[10px] sm:text-xs whitespace-nowrap transition-all active:scale-95 ${i === 0 ? "bg-black text-white shadow-[2px_2px_0px_var(--color-brand)]" : "bg-white hover:bg-brand shadow-[2px_2px_0px_black] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_black]"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Listings Grid */}
      {/* 2 columns on mobile, up to 4 on extra large screens */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
        
        {/* Add New Slot */}
        <Link href="/new" className="border-dashed border-2 sm:border-4 border-black rounded-xl flex flex-col items-center justify-center h-56 sm:h-[350px] bg-gray-50 hover:bg-brand/10 cursor-pointer group transition-colors">
          <div className="p-3 sm:p-4 bg-brand rounded-full border-2 border-black group-hover:scale-110 group-active:scale-95 transition-transform mb-3 sm:mb-4 shadow-[4px_4px_0px_black]">
            <Plus className="w-6 h-6 sm:w-8 sm:h-8" />
          </div>
          <p className="font-black uppercase text-[10px] sm:text-sm italic text-center px-2">Publicar<br className="sm:hidden" /> Nuevo Artículo</p>
        </Link>

        {/* Existing Items */}
        {[1, 2].map((i) => (
          <div
            key={i}
            className="flex flex-col bg-white overflow-hidden group border-2 md:border-[3px] border-black rounded-xl shadow-[4px_4px_0px_black] hover:translate-y-[-2px] transition-transform"
          >
            <div className="h-40 sm:h-64 border-b-2 border-black relative">
              <img
                src={`https://picsum.photos/seed/${i + 100}/400/500`}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                alt="Artículo Publicado"
              />
              <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-white border-2 border-black px-2 py-1 font-black text-[9px] sm:text-[10px] uppercase shadow-[2px_2px_0px_black]">
                Activo
              </div>
            </div>
            
            <div className="p-3 sm:p-4 flex flex-col gap-3 sm:gap-4 flex-1">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                <h3 className="font-black uppercase text-[11px] sm:text-sm truncate">
                  Artículo {i}
                </h3>
                <span className="font-black italic text-xs sm:text-sm text-brand sm:text-black">€25.00</span>
              </div>
              
              <div className="grid grid-cols-2 gap-2 mt-auto">
                <Button variant="outline" size="sm" className="h-8 sm:h-9 text-[10px] sm:text-xs px-0">
                  <Link href={`/product/${i}/edit`}>Editar</Link>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 sm:h-9 text-[10px] sm:text-xs px-0 hover:bg-red-400 hover:text-white"
                >
                  Eliminar
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}