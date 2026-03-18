"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Bell, Check, CheckCheck } from "lucide-react";
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from "@/app/actions/notifications";

export default function NotificationsPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [notifications, setNotifications] = useState<any[]>([]);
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
      setNotifications(notifs as any[]);
    } catch (error) {
      console.error("Failed to load notifications:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleMarkAsRead(id: string) {
    await markNotificationAsRead(id);
    loadNotifications();
  }

  async function handleMarkAllAsRead() {
    await markAllNotificationsAsRead();
    loadNotifications();
  }

  if (isLoading || status === "loading") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black uppercase italic">
          Notificaciones
        </h1>
        {notifications.some((n: any) => !n.read) && (
          <button
            onClick={handleMarkAllAsRead}
            className="flex items-center gap-2 text-xs font-black uppercase text-brand hover:text-black transition-colors"
          >
            <CheckCheck size={16} />
            Marcar todo leido
          </button>
        )}
      </header>

      {notifications.length === 0 ? (
        <div className="text-center py-12">
          <Bell className="w-12 h-12 mx-auto text-gray-300 mb-4" />
          <p className="font-black uppercase text-gray-400">No hay notificaciones</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notifications.map((notification: any) => (
            <div
              key={notification.id}
              className={`p-4 border-2 border-black rounded-lg flex items-start gap-4 transition-all ${
                notification.read 
                  ? "bg-gray-50 opacity-60" 
                  : "bg-white shadow-[3px_3px_0px_black]"
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                notification.type === "RESERVED" 
                  ? "bg-yellow-500" 
                  : notification.type === "SOLD" 
                    ? "bg-green-600" 
                    : "bg-brand"
              }`}>
                <Bell className="w-5 h-5 text-white" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm uppercase">{notification.message}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(notification.createdAt).toLocaleDateString("es-ES", {
                    day: "numeric",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit"
                  })}
                </p>
              </div>

              {!notification.read && (
                <button
                  onClick={() => handleMarkAsRead(notification.id)}
                  className="p-2 hover:bg-gray-100 rounded-lg shrink-0"
                >
                  <Check size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
