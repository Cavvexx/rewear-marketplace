"use client";

import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  MessageSquare, 
  Heart, 
  Tag, 
  Package,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from "@/app/actions/notifications";

interface NotificationItem {
  id: string;
  type: string;
  message: string;
  productId?: string | null;
  link?: string | null;
  read: boolean;
  createdAt: Date;
}

export default function NotificationsPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      loadNotifications();
    }
  }, [status, router]);

  async function loadNotifications() {
    try {
      const notifs = await getNotifications();
      setNotifications(notifs as NotificationItem[]);
    } catch (error) {
      console.error("Failed to load notifications:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleMarkAllAsRead() {
    await markAllNotificationsAsRead();
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  }

  function getNotificationIcon(type: string) {
    switch (type) {
      case 'RESERVED':
        return Package;
      case 'SOLD':
        return Tag;
      case 'message':
        return MessageSquare;
      case 'like':
        return Heart;
      default:
        return Bell;
    }
  }

  function getNotificationColor(type: string) {
    switch (type) {
      case 'RESERVED':
        return 'bg-yellow-500';
      case 'SOLD':
        return 'bg-brand';
      case 'message':
        return 'bg-accent';
      case 'like':
        return 'bg-red-400';
      default:
        return 'bg-gray-400';
    }
  }

  function getNotificationTitle(type: string) {
    switch (type) {
      case 'RESERVED':
        return 'ARTÍCULO RESERVADO';
      case 'SOLD':
        return '¡ARTÍCULO VENDIDO!';
      case 'message':
        return 'MENSAJE NUEVO';
      case 'like':
        return 'NUEVO INTERÉS';
      default:
        return 'NOTIFICACIÓN';
    }
  }

  function formatTime(date: Date) {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'AHORA MISMO';
    if (minutes < 60) return `HACE ${minutes} MIN`;
    if (hours < 24) return `HACE ${hours} HOR`;
    return `HACE ${days} DÍAS`;
  }

  if (isLoading || status === "loading") {
    return (
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-6 md:py-12 flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-6 md:py-12">
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12 border-b-[3px] md:border-b-4 border-black pb-6 md:pb-8">
        <div className="space-y-4 md:space-y-4">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase text-gray-500 tracking-widest px-1">
            <Bell size={14} /> Centro de Control
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none">
            Notifica<span className="bg-brand px-2 md:px-3 border-2 md:border-[3px] border-black shadow-[4px_4px_0px_black] inline-block mt-1 md:mt-0">ciones.</span>
          </h1>
        </div>

        <div className="flex w-full md:w-auto">
          {notifications.some((n: NotificationItem) => !n.read) && (
            <Button 
              variant="outline" 
              onClick={handleMarkAllAsRead}
              className="w-full md:w-auto border-2 md:border-[3px] border-black font-black uppercase text-[10px] md:text-xs h-12 shadow-[3px_3px_0px_black] active:translate-y-[1px] active:shadow-none transition-all"
            >
              <CheckCircle2 className="mr-2 w-4 h-4" /> Marcar Leídas
            </Button>
          )}
        </div>
      </header>

      {/* Notifications List */}
      <div className="space-y-5 md:space-y-6">
        {notifications.map((n: NotificationItem) => {
          const Icon = getNotificationIcon(n.type);
          const colorClass = getNotificationColor(n.type);
          const title = getNotificationTitle(n.type);
          
          return (
            <Link
              key={n.id}
              href={n.link || '/notifications'}
              className={`
                relative flex items-center gap-4 md:gap-6 p-4 md:p-6 border-2 md:border-[3px] border-black rounded-xl md:rounded-2xl transition-all block
                ${n.read 
                  ? 'bg-white opacity-60' 
                  : 'bg-white shadow-[4px_4px_0px_black] md:shadow-[8px_8px_0px_black] -translate-x-0.5 -translate-y-0.5'
                }
              `}
            >
              <div className={`${colorClass} border-2 md:border-[3px] border-black p-3 md:p-4 rounded-lg md:rounded-xl shadow-[2px_2px_0px_black] md:shadow-[4px_4px_0px_black] shrink-0`}>
                <Icon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2.5} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-black uppercase text-xs sm:text-sm md:text-lg italic leading-tight truncate">
                    {title}
                  </h3>
                  {!n.read && (
                    <span className="w-2 h-2 bg-brand border border-black rounded-full animate-pulse shrink-0" />
                  )}
                </div>
                <p className="text-[10px] md:text-sm font-bold text-gray-600 uppercase tracking-tight leading-snug mb-1 md:mb-2 line-clamp-2">
                  {n.message}
                </p>
                <span className="text-[8px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest italic">
                  {formatTime(n.createdAt)}
                </span>
              </div>

              <button className="p-2 md:p-3 hover:bg-brand border-2 border-transparent hover:border-black rounded-lg transition-all shrink-0">
                <ArrowRight className="w-4 h-4 md:w-6 md:h-6" />
              </button>
            </Link>
          );
        })}
      </div>

      {/* Empty State */}
      {notifications.length === 0 && (
        <div className="py-20 md:py-24 text-center border-2 md:border-[3px] border-black border-dashed rounded-2xl md:rounded-3xl bg-gray-50">
          <p className="font-black uppercase text-lg md:text-xl text-gray-400 italic tracking-tighter">Silencio en el archivo</p>
          <p className="text-[8px] md:text-[10px] font-bold uppercase text-gray-400 mt-2 tracking-[0.2em]">Sincronizando nuevas actualizaciones...</p>
        </div>
      )}
    </div>
  );
}
