"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Trash2, ShoppingCart, ArrowRight, Tag, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getFavoriteProducts, removeFavorite } from "@/app/actions/favorites";

export default function FavoritesPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(true);
  const [favorites, setFavorites] = useState<any[]>([]);
  const [removingId, setRemovingId] = useState<string | null>(null);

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
      setFavorites(data);
    } catch (error) {
      console.error("Failed to load favorites:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleRemove(productId: string) {
    setRemovingId(productId);
    await removeFavorite(productId);
    setFavorites(favorites.filter(f => f.id !== productId));
    setRemovingId(null);
  }

  if (isLoading || status === "loading") {
    return (
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 md:py-12 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const totalPrice = favorites.reduce((acc, curr) => acc + Number(curr.price), 0);

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 md:py-12">
      <header className="mb-8 md:mb-12 border-b-[4px] border-black pb-6 md:pb-8">
        <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter italic leading-none">
          TUS <span className="bg-accent px-2 md:px-4 border-2 border-black shadow-[4px_4px_0px_black] md:shadow-[6px_6px_0px_black] inline-block mt-2 sm:mt-0">FAVORITOS.</span>
        </h1>
        <div className="flex flex-wrap gap-2 sm:gap-4 mt-6">
          <span className="text-[10px] font-black uppercase bg-black text-white px-3 py-1 rounded">Lista: {favorites.length}</span>
          <span className="text-[10px] font-black uppercase border-2 border-black px-3 py-1 rounded italic">Total Estimado: €{totalPrice.toFixed(2)}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_350px] gap-8 md:gap-12 items-start">
        
        {/* Main List */}
        <div className="space-y-4 md:space-y-6">
          {favorites.length > 0 ? favorites.map((item) => (
            <div 
              key={item.id} 
              className="group bg-white border-2 md:border-[3px] border-black shadow-[4px_4px_0px_black] rounded-xl flex flex-col md:flex-row md:items-stretch lg:items-center p-4 gap-4 md:gap-0 hover:bg-brand/5 transition-colors relative"
            >
              {/* Product ID & Image */}
              <div className="flex items-center gap-4 md:w-[40%] lg:w-[35%] shrink-0 md:pr-4">
                <span className="hidden lg:block text-[10px] font-black uppercase text-gray-400 rotate-180 [writing-mode:vertical-lr]">#{item.id.slice(0, 8)}</span>
                <div className="w-20 h-20 md:w-24 md:h-24 border-2 border-black rounded-lg overflow-hidden shrink-0">
                  <img src={item.images?.[0] || "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=300"} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt={item.title} />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="lg:hidden text-[9px] font-black text-gray-400 mb-1 block">#{item.id.slice(0, 8)}</span>
                  <h3 className="font-black uppercase text-sm md:text-base italic leading-tight line-clamp-2">{item.title}</h3>
                  <p className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase mt-1 flex items-center gap-1 truncate">
                    <MapPin size={10} className="shrink-0" /> <span className="truncate">{item.seller || "Vendedor"}</span>
                  </p>
                </div>
              </div>

              {/* Technical Specs */}
              <div className="flex-1 grid grid-cols-2 gap-2 border-t-2 md:border-t-0 md:border-l-2 border-black/10 pt-3 md:pt-0 md:px-4 lg:px-6 items-center min-w-0">
                <div className="truncate">
                  <p className="text-[9px] font-black uppercase text-gray-400 mb-0.5 md:mb-1 flex items-center gap-1"><Tag size={10} className="shrink-0" /> Talla</p>
                  <p className="font-black text-xs md:text-sm uppercase truncate">{item.size || "N/A"}</p>
                </div>
                <div className="truncate">
                  <p className="text-[9px] font-black uppercase text-gray-400 mb-0.5 md:mb-1 flex items-center gap-1"><Clock size={10} className="shrink-0" /> Estado</p>
                  <p className="font-black text-xs md:text-sm uppercase text-brand truncate">Disponible</p>
                </div>
              </div>

              {/* Price & Actions */}
              <div className="flex items-center justify-between md:flex-col lg:flex-row md:justify-center lg:justify-end md:items-end lg:items-center gap-4 md:gap-2 lg:gap-6 border-t-2 md:border-t-0 md:border-l-2 border-black/10 pt-3 md:pt-0 md:pl-4 lg:pl-6 shrink-0">
                <p className="text-2xl md:text-3xl font-black italic">€{Number(item.price).toFixed(2)}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleRemove(item.id)}
                    disabled={removingId === item.id}
                    className="p-2 md:p-2.5 border-2 border-black rounded-lg bg-white hover:bg-red-400 hover:text-white transition-colors shadow-[2px_2px_0px_black] active:shadow-none active:translate-y-[2px] shrink-0 disabled:opacity-50"
                    aria-label="Eliminar"
                  >
                    {removingId === item.id ? (
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                    )}
                  </button>
                  <Link href={`/product/${item.id}`}>
                    <Button variant="default" className="h-9 md:h-10 px-4 md:px-5 shrink-0">
                      <ShoppingCart className="w-4 h-4 md:w-4 md:h-4 mr-2 hidden sm:block" /> 
                      <span>Comprar</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )) : (
            <div className="text-center py-20 border-2 border-dashed border-black rounded-xl bg-white">
              <p className="font-black uppercase text-xl">Tu lista está vacía.</p>
              <p className="font-bold text-sm text-gray-500 mt-2">¡Ve a buscar algunas joyas!</p>
              <Link href="/">
                <Button className="mt-4">Explorar Productos</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Sidebar Summary */}
        <aside className="xl:sticky xl:top-24 space-y-4 md:space-y-6">
          <div className="bg-brand border-2 md:border-[3px] border-black rounded-xl shadow-[4px_4px_0px_black] md:shadow-[8px_8px_0px_black] p-6 md:p-8">
            <h4 className="font-black uppercase italic text-xl mb-4 md:mb-6">Compra Rápida</h4>
            <p className="text-[10px] font-bold uppercase mb-6 md:mb-8 leading-relaxed">
              El envío combinado está disponible para artículos del mismo vendedor para ahorrar costes de envío.
            </p>
            <div className="border-t-2 border-black pt-4 md:pt-6 space-y-3 md:space-y-4">
              <div className="flex justify-between font-black uppercase text-xs text-black/60">
                <span>Artículos</span>
                <span>{favorites.length}</span>
              </div>
              <div className="flex justify-between font-black uppercase text-lg md:text-xl">
                <span>Subtotal</span>
                <span>€{totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <Link href={"/checkout"}>
            <Button size="lg" className="w-full mt-6 md:mt-8 bg-black text-white hover:bg-black/90">
              Proceder al Pago <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
