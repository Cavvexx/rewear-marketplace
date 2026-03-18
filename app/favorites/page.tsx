"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { getFavoriteProducts } from "@/app/actions/favorites";

export default function FavoritesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [favorites, setFavorites] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/favorites");
    } else if (status === "authenticated") {
      loadFavorites();
    }
  }, [status, router]);

  async function loadFavorites() {
    try {
      const data = await getFavoriteProducts();
      setFavorites(data || []);
    } catch (error) {
      console.error("Error loading favorites:", error);
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading || status === "loading") {
    return (
      <div className="max-w-[1600px] mx-auto py-32 flex items-center justify-center">
        <div className="w-12 h-12 border-[4px] border-black border-t-brand rounded-full animate-spin shadow-[4px_4px_0px_black]" />
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 md:py-12">
      {/* Header Section */}
      <header className="mb-8 md:mb-12 border-b-[3px] md:border-b-[4px] border-black pb-6 md:pb-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase mb-4 hover:text-brand transition-colors w-fit tracking-wider"
        >
          <ArrowLeft size={14} /> Volver al Archivo
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none">
            Tus{" "}
            <span className="bg-brand px-2 sm:px-4 border-2 md:border-[3px] border-black shadow-[4px_4px_0px_black] md:shadow-[6px_6px_0px_black] inline-block mt-2 sm:mt-0">
              Favoritos.
            </span>
          </h1>

          {/* Tracker Badge */}
          <div className="flex items-center w-fit gap-2 text-[10px] sm:text-xs font-black uppercase tracking-widest bg-accent border-2 md:border-[3px] border-black px-4 py-2 sm:py-3 rounded-xl shadow-[3px_3px_0px_black] md:shadow-[4px_4px_0px_black]">
            <Heart size={16} className="fill-black" /> {favorites.length}{" "}
            Guardados
          </div>
        </div>
      </header>

      {/* Grid Section */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {/* Empty State */}
        {favorites.length === 0 ? (
          <div className="col-span-full py-16 md:py-24 text-center border-2 md:border-[3px] border-black border-dashed rounded-2xl md:rounded-3xl bg-gray-50 flex flex-col items-center justify-center">
            <Heart size={48} className="text-gray-300 mb-4" strokeWidth={1.5} />
            <p className="font-black uppercase text-lg md:text-2xl text-gray-400 italic tracking-tighter">
              Archivo Vacío
            </p>
            <p className="text-[10px] md:text-xs font-bold uppercase text-gray-400 mt-2 tracking-[0.2em] mb-6 md:mb-8">
              Aún no has guardado ninguna joya.
            </p>
            <Button className="h-12 sm:h-14 px-8 border-2 md:border-[3px] border-black shadow-[4px_4px_0px_black] hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-y-[2px] active:shadow-none transition-all">
              <Link href="/" className="flex items-center">
                <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-2" /> Explorar
                Archivo
              </Link>
            </Button>
          </div>
        ) : (
          favorites.map((product: any) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              location={product.location}
              images={product.images}
              status={product.status}
            />
          ))
        )}
      </div>
    </div>
  );
}
