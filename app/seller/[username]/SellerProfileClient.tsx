"use client";
import React from "react";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { BadgeCheck, Star, MessageSquare, Share2, MapPin } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";

export default function SellerProfileClient({ seller }: { seller: any }) {
  const { data: session } = useSession();

  if (!seller) {
    return (
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 md:py-12 text-center">
        <h1 className="text-4xl font-black uppercase italic tracking-tighter">Vendedor no encontrado</h1>
      </div>
    );
  }

  // Extraer iniciales del usuario de la base de datos
  const sellerInitials = seller.name 
    ? seller.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "RV";

  // Cargar productos de Prisma
  const products = seller.products || [];

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 md:py-12">
      {/* SELLER HEADER CARD */}
      <section className="bg-white border-2 md:border-[3px] border-black rounded-xl shadow-[6px_6px_0px_black] md:shadow-[8px_8px_0px_black] p-6 md:p-12 mb-10 md:mb-16 flex flex-col md:flex-row gap-6 md:gap-10 items-center">
        {/* Profile Avatar */}
        <div className="relative shrink-0">
          {seller.avatar ? (
            <img 
              src={seller.avatar} 
              alt={seller.name || "Seller"}
              className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 border-[3px] md:border-[4px] border-black rounded-full object-cover shadow-[4px_4px_0px_black] md:shadow-[6px_6px_0px_black]"
            />
          ) : (
            <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-brand border-[3px] md:border-[4px] border-black rounded-full flex items-center justify-center text-4xl sm:text-5xl font-black shadow-[4px_4px_0px_black] md:shadow-[6px_6px_0px_black]">
              {sellerInitials}
            </div>
          )}
          <div
            className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 bg-accent border-2 border-black p-1.5 sm:p-2 rounded-lg shadow-[2px_2px_0px_black]"
            title="Vendedor Destacado"
          >
            <BadgeCheck className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        </div>

        {/* Seller Info */}
        <div className="flex-1 text-center md:text-left space-y-3 sm:space-y-4 w-full">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase italic tracking-tighter truncate">
              {seller.name || "RetroVault_ES"}
            </h1>
            <div className="flex items-center justify-center md:justify-start gap-1 sm:gap-2 bg-black text-white px-2 sm:px-3 py-1 rounded-md self-center md:self-auto shrink-0">
              <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-brand text-brand" />
              <span className="text-[10px] sm:text-xs font-black uppercase">
                5.0 (142 Reseñas)
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4 text-gray-400 font-bold uppercase text-[10px] sm:text-xs tracking-widest">
            <span className="flex items-center gap-1">
              <MapPin size={12} className="sm:w-[14px] sm:h-[14px]" /> Madrid, España
            </span>
            <span>Miembro desde 2024</span>
          </div>

          {/* Biografía actualizada centrada en ropa */}
          <p className="max-w-xl text-[11px] sm:text-sm font-bold text-gray-600 uppercase leading-relaxed mx-auto md:mx-0">
            {seller.bio || "Este vendedor aún no tiene descripción."}
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row md:flex-col gap-2 sm:gap-3 w-full md:w-auto shrink-0 mt-4 md:mt-0">
          {session?.user?.id !== seller.id ? (
            <Link href={`/chat?sellerId=${seller.id}`} className="w-full">
              <Button
                size="lg"
                className="w-full sm:w-auto h-12 md:h-14 px-6 sm:px-10 text-xs sm:text-sm"
              >
                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mr-2" /> Contactar
              </Button>
            </Link>
          ) : (
            <Button
              size="lg"
              className="w-full sm:w-auto h-12 md:h-14 px-6 sm:px-10 text-xs sm:text-sm bg-gray-400 cursor-not-allowed"
              disabled
            >
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 mr-2" /> Eres tú
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            className="w-full sm:w-auto h-10 border-2 text-[10px] sm:text-xs"
          >
            <Share2 className="w-3 h-3 sm:w-4 sm:h-4 mr-2" /> Compartir Perfil
          </Button>
        </div>
      </section>

      {/* FILTER TABS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 md:mb-8 border-b-[3px] md:border-b-4 border-black pb-4">
        <div className="flex gap-4 sm:gap-8 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          <button className="font-black uppercase italic text-lg sm:text-xl md:text-2xl border-b-[3px] md:border-b-4 border-brand -mb-[19px] md:-mb-[20px] pb-3 md:pb-4 whitespace-nowrap">
            Artículos ({products.length})
          </button>
          <button className="font-black uppercase italic text-lg sm:text-xl md:text-2xl text-gray-400 hover:text-black transition-colors pb-3 md:pb-4 whitespace-nowrap">
            Reseñas
          </button>
        </div>
        <p className="hidden md:block text-[10px] sm:text-xs font-black uppercase text-gray-400 shrink-0">
          Ordenar por: Recientes
        </p>
      </div>

      {/* SELLER INVENTORY GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
        {products.length === 0 ? (
          <div className="col-span-full py-12 text-center border-2 md:border-[3px] border-black border-dashed bg-white rounded-xl">
            <p className="font-black text-xl uppercase">Inventario Vacío</p>
            <p className="text-gray-500 font-bold text-xs uppercase tracking-widest mt-2">Este vendedor no tiene artículos activos.</p>
          </div>
        ) : (
          products.map((p: any) => (
            <ProductCard 
              key={p.id} 
              id={p.id}
              title={p.title}
              price={p.price}
              location={p.location}
              images={p.images}
              status={p.status}
            />
          ))
        )}
      </div>

      {/* SOLD HISTORY TEASER */}
      <section className="mt-16 md:mt-24">
        <h3 className="font-black uppercase italic text-lg md:text-xl mb-6 md:mb-8 opacity-40 flex items-center gap-4">
          <span className="whitespace-nowrap">Archivo Vendido</span>{" "}
          <div className="h-[2px] flex-1 bg-black/10" />
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 sm:gap-4 opacity-30 grayscale pointer-events-none select-none">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="aspect-square bg-gray-200 border-2 border-black rounded-lg shadow-[2px_2px_0px_black]"
            />
          ))}
        </div>
      </section>
    </div>
  );
}