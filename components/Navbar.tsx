"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ShoppingBag, Search, PlusCircle, User, Heart, X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useSession } from "next-auth/react";
import { useAppStore } from "@/lib/store";
import { getFavorites } from "@/app/actions/favorites";

export default function Navbar() {
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const { data: session, status } = useSession();
  const { favorites, setFavorites } = useAppStore();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");

  useEffect(() => {
    if (status === "authenticated") {
      getFavorites().then((favs) => {
        setFavorites(favs);
      });
    } else if (status === "unauthenticated") {
      setFavorites([]);
    }
  }, [status, setFavorites]);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b-2 border-black py-4 relative">
      <div className="max-w-400 mx-auto flex items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="bg-brand border-2 border-black p-1.5 rounded-lg shadow-[3px_3px_0px_black] transition-transform group-active:translate-y-[2px]">
            <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <span className="text-xl sm:text-2xl font-black uppercase italic tracking-tighter">
            REWEAR
          </span>
        </Link>

        {/* Desktop Search Bar (Hidden on mobile, visible on md+) */}
        <div className="flex-1 max-w-md relative hidden md:block">
          <Input placeholder="Buscar joyas..." className="pl-12 w-full" />
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-gray-400" />
        </div>

        {/* Actions Menu */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Mobile Search Icon (Opens the search overlay) */}
          <button
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95"
            onClick={() => setIsMobileSearchOpen(true)}
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Sell Button */}
          <Button variant="default" size="sm" className="px-3 sm:px-4">
            <Link
              href={session ? "/new" : "/login?callbackUrl=/new"}
              className="flex items-center gap-2"
            >
              <PlusCircle className="w-5 h-5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Vender</span>
            </Link>
          </Button>

          {/* Profile & Favorites */}
          <div className="flex items-center gap-1 sm:gap-2 border-l-2 border-black pl-3 sm:pl-4">
            <Link
              href="/favorites"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95 relative"
            >
              <Heart className="w-5 h-5" />
              {status === "authenticated" && favorites.length > 0 && (
                <span className="absolute bottom-6 -right-1 bg-brand border-2 border-black rounded-full w-4 h-4 text-[8px] font-black flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>

            <Link
              href="/profile"
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95"
            >
              <User className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* MOBILE SEARCH OVERLAY */}
      {isMobileSearchOpen && (
        <div className="absolute inset-0 bg-white z-50 flex md:hidden items-center px-4 gap-3 animate-in fade-in zoom-in-95 duration-200">
          <div className="relative flex-1">
            <Input
              autoFocus
              placeholder="Buscar joyas..."
              className="pl-10 w-full"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          </div>
          <button
            onClick={() => setIsMobileSearchOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95 shrink-0 border-2 border-transparent hover:border-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}
    </nav>
  );
}
