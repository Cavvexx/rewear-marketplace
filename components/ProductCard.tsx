"use client"
import React, { useState, useEffect } from 'react';
import { Heart, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { toggleFavorite as toggleFavoriteAction, getFavorites } from '@/app/actions/favorites';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  images?: string[];
  image?: string;
  location?: string;
}

export default function ProductCard({ id, title, price, images, image, location }: ProductCardProps) {
  const displayImages = images || (image ? [image] : []);
  const router = useRouter();
  const { data: session, status } = useSession();
  const { favorites, setFavorites, toggleFavorite: toggleFavoriteStore } = useAppStore();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (status === "authenticated") {
      getFavorites().then((favs) => {
        setFavorites(favs);
      });
    }
  }, [status, setFavorites]);

  useEffect(() => {
    setIsFavorite(favorites.includes(id));
  }, [favorites, id]);

  const displayImage = (displayImages && displayImages.length > 0) 
    ? displayImages[0] 
    : "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500";

  const handleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (status === "unauthenticated") {
      router.push(`/login?callbackUrl=/product/${id}`);
      return;
    }

    setIsLoading(true);
    try {
      const result = await toggleFavoriteAction(id);
      if (result?.needsAuth) {
        router.push(`/login?callbackUrl=/product/${id}`);
      } else {
        toggleFavoriteStore(id);
        setIsFavorite(result?.isFavorite ?? !isFavorite);
      }
    } catch (error) {
      console.error("Error toggling favorite:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="group neo-card flex flex-col overflow-hidden bg-white border-[3px] border-black h-full relative">
      <button 
        onClick={handleFavorite}
        disabled={isLoading}
        className={`absolute top-2 right-2 z-10 p-2 border-2 border-black rounded-lg transition-all shadow-[2px_2px_0px_black] active:shadow-none active:translate-x-[1px] active:translate-y-[1px] disabled:opacity-50
          ${isFavorite ? 'bg-brand text-black' : 'bg-white hover:bg-brand/20'}
        `}
      >
        <Heart size={16} fill={isFavorite ? "currentColor" : "none"} strokeWidth={2.5} />
      </button>

      <Link href={`/product/${id}`} className="flex flex-col h-full">
        <div className="h-48 sm:h-64 relative overflow-hidden bg-gray-100 border-b-[3px] border-black">
          <img 
            src={displayImage} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
          />
          <div className="absolute bottom-2 left-2 bg-accent border-2 border-black px-2 py-1 font-black text-[10px] sm:text-xs shadow-[2px_2px_0px_black]">
            €{Number(price).toFixed(2)}
          </div>
        </div>

        <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between">
          <div className="mb-2">
            <h3 className="font-black uppercase text-[10px] sm:text-sm leading-tight group-hover:text-brand transition-colors line-clamp-1">
              {title}
            </h3>
            <div className="flex items-center gap-1 mt-1 sm:mt-2 text-gray-400">
              <MapPin size={10} />
              <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest truncate">
                {location || "Sin ubicación"}
              </span>
            </div>
          </div>

          <div className="w-full py-2 bg-black text-white text-[8px] sm:text-[10px] font-black uppercase rounded-md border-2 border-black text-center group-hover:shadow-[3px_3px_0px_var(--color-brand)] transition-all">
            Ver Producto
          </div>
        </div>
      </Link>
    </div>
  );
}
