"use client";
import React, { useState, useEffect, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ShoppingBag, Search, PlusCircle, User, Heart, X, MessageCircle, Bell } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useSession } from "next-auth/react";
import { useAppStore } from "@/lib/store";
import { getFavorites } from "@/app/actions/favorites";
import { getUnreadCount } from "@/app/actions/messages";
import { getUnreadNotificationCount } from "@/app/actions/notifications";

export default function Navbar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const { data: session, status } = useSession();
  const { favorites, setFavorites } = useAppStore();

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    if (status === "authenticated") {
      getFavorites().then((favs) => {
        setFavorites(favs);
      });
      loadCounts();
      const interval = setInterval(loadCounts, 5000);
      return () => clearInterval(interval);
    } else if (status === "unauthenticated") {
      setFavorites([]);
      setUnreadMessages(0);
      setUnreadNotifications(0);
    }
  }, [status, setFavorites]);

  async function loadCounts() {
    try {
      const [msgCount, notifCount] = await Promise.all([
        getUnreadCount(),
        getUnreadNotificationCount()
      ]);
      setUnreadMessages(msgCount);
      setUnreadNotifications(notifCount);
    } catch (error) {
      console.error("Failed to load counts:", error);
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    
    const category = searchParams.get('category');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    
    if (category) params.set('category', category);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    
    startTransition(() => {
      router.push(`/?${params.toString()}`, { scroll: false });
    });
    
    setIsMobileSearchOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b-2 md:border-b-[3px] border-black py-3 sm:py-4 relative">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-2 sm:gap-6 px-4 sm:px-6">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="bg-brand border-2 border-black p-1 sm:p-1.5 rounded-lg shadow-[2px_2px_0px_black] sm:shadow-[3px_3px_0px_black] transition-transform group-active:translate-y-[2px]">
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <span className="text-lg sm:text-2xl font-black uppercase italic tracking-tighter">
            REWEAR
          </span>
        </Link>

        {/* Desktop Search Bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md relative hidden md:block">
          <Input 
            placeholder="Buscar piezas..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 w-full h-10 border-2 border-black" 
          />
          <Search className="absolute left-4 top-3 w-4 h-4 text-gray-400" />
        </form>

        {/* Actions Menu */}
        <div className="flex items-center gap-1 sm:gap-4 shrink-0">
          
          {/* Mobile Search Icon */}
          <button
            className="md:hidden p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95"
            onClick={() => setIsMobileSearchOpen(true)}
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Sell Button */}
          <Button variant="default" size="sm" className="h-8 sm:h-9 px-2 sm:px-4 ml-1 sm:ml-0">
            <Link
              href={session ? "/new" : "/login?callbackUrl=/new"}
              className="flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline text-sm">Vender</span>
            </Link>
          </Button>

          {/* Profile & Favorites & Messages */}
          <div className="flex items-center gap-0.5 sm:gap-2 border-l-2 border-black pl-2 sm:pl-4 ml-1 sm:ml-0">
            
            {/* Messages */}
            <Link
              href="/chat"
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95 relative"
            >
              <MessageCircle className="w-5 h-5" />
              {status === "authenticated" && unreadMessages > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 border-2 border-black rounded-full w-4 h-4 sm:w-4 sm:h-4 text-[8px] font-black flex items-center justify-center text-white">
                  {unreadMessages > 9 ? '9+' : unreadMessages}
                </span>
              )}
            </Link>

            {/* Notifications */}
            <Link
              href="/notifications"
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95 relative"
            >
              <Bell className="w-5 h-5" />
              {status === "authenticated" && unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-400 border-2 border-black rounded-full w-4 h-4 sm:w-4 sm:h-4 text-[8px] font-black flex items-center justify-center text-black">
                  {unreadNotifications > 9 ? '9+' : unreadNotifications}
                </span>
              )}
            </Link>

            {/* Favorites */}
            <Link
              href="/favorites"
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95 relative"
            >
              <Heart className="w-5 h-5" />
              {status === "authenticated" && favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand border-2 border-black rounded-full w-4 h-4 sm:w-4 sm:h-4 text-[8px] font-black flex items-center justify-center text-black">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Profile */}
            <Link
              href="/profile"
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95"
            >
              <User className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* MOBILE SEARCH OVERLAY */}
      {isMobileSearchOpen && (
        <form onSubmit={handleSearch} className="absolute inset-0 bg-white z-50 flex md:hidden items-center px-4 gap-3 animate-in fade-in zoom-in-95 duration-200 border-b-2 border-black">
          <div className="relative flex-1">
            <Input
              autoFocus
              placeholder="Buscar piezas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-full border-2 border-black h-10"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          </div>
          <button
            type="button"
            onClick={() => setIsMobileSearchOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors active:scale-95 shrink-0 border-2 border-transparent hover:border-black"
          >
            <X className="w-5 h-5" />
          </button>
        </form>
      )}
    </nav>
  );
}
