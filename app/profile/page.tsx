"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  Package,
  Heart,
  Settings,
  ShoppingBag,
  Plus,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getUserProducts } from "@/app/actions/getUserProducts";
import { deleteProduct } from "@/app/actions/deleteProduct";
import { getCurrentUser } from "@/app/actions/updateProfile";
import { getPurchasedProducts } from "@/app/actions/messages";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState<any[]>([]);
  const [purchasedProducts, setPurchasedProducts] = useState<any[]>([]);
  const [userData, setUserData] = useState<any>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  // Add state for Tab Navigation
  const [activeTab, setActiveTab] = useState("Mis Anuncios");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated" && !loaded) {
      loadProducts();
      setLoaded(true);
    }
  }, [status, router, loaded]);

  async function loadProducts() {
    try {
      const [userProducts, user, purchased] = await Promise.all([
        getUserProducts(),
        getCurrentUser(),
        getPurchasedProducts(),
      ]);
      
      setProducts(userProducts);
      setUserData(user);
      setPurchasedProducts(purchased);
    } catch (error) {
      console.error("Failed to load products:", error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete(productId: string) {
    if (!confirm("¿Estás seguro de que quieres eliminar este producto?"))
      return;

    setDeletingId(productId);
    const result = await deleteProduct(productId);

    if (result?.error) {
      alert(result.error);
    } else {
      setProducts(products.filter((p: any) => p.id !== productId));
    }
    setDeletingId(null);
  }

  const handleLogout = async () => {
    await signOut({ redirect: true, callbackUrl: "/" });
  };

  if (isLoading || status === "loading") {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 md:py-12 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const userName = session.user?.name || "Usuario";
  const userInitial = userName.charAt(0).toUpperCase();

  // Filter products based on status
  const activeProducts = products.filter((p) => p.status !== "SOLD");
  const soldProducts = products.filter((p) => p.status === "SOLD");

  return (
    // Scaled down padding and spacing for mobile. Corrected max-w-400 to max-w-[1400px] to prevent layout collapse.
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8 md:space-y-12">
      {/* Profile Header */}
      <section className="flex flex-col md:flex-row items-center gap-6 md:gap-8 bg-white border-2 md:border-[3px] border-black p-6 md:p-10 rounded-2xl shadow-[4px_4px_0px_black] md:shadow-[8px_8px_0px_black]">
        {/* Avatar scales down on mobile */}
        <div className="w-24 h-24 md:w-32 md:h-32 bg-brand border-2 md:border-[3px] border-black rounded-full flex items-center justify-center text-4xl md:text-5xl font-black shadow-[4px_4px_0px_black] shrink-0 overflow-hidden">
          {userData?.avatar ? (
            <img
              src={userData.avatar}
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            userInitial
          )}
        </div>

        <div className="text-center md:text-left flex-1">
          <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-3 md:mb-4">
            {userName}
          </h2>
          <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
            <span className="text-[10px] md:text-xs font-black uppercase bg-black text-white px-3 py-1.5 rounded-md">
              {products.length} {products.length === 1 ? "Anuncio" : "Anuncios"}
            </span>
            <span className="text-[10px] md:text-xs font-black uppercase bg-accent border-2 border-black px-3 py-1.5 rounded-md shadow-[2px_2px_0px_black]">
              ⭐ 5.0 (0 Reseñas)
            </span>
          </div>
          {userData?.bio && (
            <p className="text-xs md:text-sm font-medium text-gray-600 mt-3 md:mt-4 italic">
              {userData.bio}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2 w-full md:w-auto">
          {/* Fixed Link nesting with asChild via direct button nesting standard */}
          <Button
            variant="outline"
            className="w-full md:w-auto h-12 px-6 border-2 border-black"
          >
            <Link href="/profile/edit" className="flex items-center">
              <Settings className="mr-2 w-5 h-5" /> Editar Perfil
            </Link>
          </Button>
          <Button
            variant="outline"
            className="w-full md:w-auto h-12 px-6 border-2 border-red-500 text-red-600 hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 w-5 h-5" /> Cerrar Sesión
          </Button>
        </div>
      </section>

      {/* Tabs / Navigation */}
      {/* Ensures it can be swiped horizontally on small screens */}
      <div className="flex gap-2 sm:gap-4 border-b-2 border-black pb-4 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
        {["Mis Anuncios", "Vendidos", "Compras", "Favoritos"].map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 sm:px-6 sm:py-2.5 rounded-full border-2 border-black font-black uppercase text-[10px] sm:text-xs whitespace-nowrap transition-all active:scale-95 ${isActive ? "bg-black text-white shadow-[2px_2px_0px_var(--color-brand)]" : "bg-white hover:bg-brand shadow-[2px_2px_0px_black] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_black]"}`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Listings Grid */}
      {/* 2 columns on mobile, up to 4 on extra large screens */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 md:gap-8">
        {/* === TAB: MIS ANUNCIOS === */}
        {activeTab === "Mis Anuncios" && (
          <>
            <Link
              href="/new"
              className="border-dashed border-2 sm:border-4 border-black rounded-xl flex flex-col items-center justify-center h-56 sm:h-[350px] bg-gray-50 hover:bg-brand/10 cursor-pointer group transition-colors"
            >
              <div className="p-3 sm:p-4 bg-brand rounded-full border-2 border-black group-hover:scale-110 group-active:scale-95 transition-transform mb-3 sm:mb-4 shadow-[4px_4px_0px_black]">
                <Plus className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <p className="font-black uppercase text-[10px] sm:text-sm italic text-center px-2">
                Publicar
                <br className="sm:hidden" /> Nuevo Artículo
              </p>
            </Link>

            {activeProducts.map((product) => (
              <div
                key={product.id}
                className="flex flex-col bg-white overflow-hidden group border-2 md:border-[3px] border-black rounded-xl shadow-[4px_4px_0px_black] hover:translate-y-[-2px] transition-transform"
              >
                <div className="h-40 sm:h-64 border-b-2 border-black relative">
                  <img
                    src={product.images?.[0] || "https://picsum.photos/400/500"}
                    className="w-full h-full object-cover grayscale-0 transition-all duration-300"
                    alt={product.title}
                  />
                </div>

                <div className="p-3 sm:p-4 flex flex-col gap-3 sm:gap-4 flex-1">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                    <h3 className="font-black uppercase text-[11px] sm:text-sm truncate">
                      {product.title}
                    </h3>
                    <span className="font-black italic text-xs sm:text-sm text-brand sm:text-black">
                      €{Number(product.price).toFixed(2)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-auto">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 sm:h-9 text-[10px] sm:text-xs px-0"
                    >
                      <Link href={`/product/${product.id}/edit`}>Editar</Link>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 sm:h-9 text-[10px] sm:text-xs px-0 hover:bg-red-400 hover:text-white"
                      onClick={() => handleDelete(product.id)}
                      disabled={deletingId === product.id}
                    >
                      {deletingId === product.id ? "..." : "Eliminar"}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}

        {/* === TAB: VENDIDOS === */}
        {activeTab === "Vendidos" && (
          <>
            {soldProducts.length === 0 ? (
              <div className="col-span-full py-12 text-center border-2 md:border-[3px] border-black border-dashed bg-white rounded-xl">
                <p className="text-xl font-black uppercase">No hay ventas</p>
                <p className="text-gray-500 font-bold mt-2 text-xs uppercase">
                  Aún no has vendido ningún artículo.
                </p>
              </div>
            ) : (
              soldProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col bg-white overflow-hidden group border-2 md:border-[3px] border-black rounded-xl shadow-[4px_4px_0px_black] opacity-75 grayscale hover:grayscale-0 transition-all"
                >
                  <div className="h-40 sm:h-64 border-b-2 border-black relative">
                    <img
                      src={
                        product.images?.[0] || "https://picsum.photos/400/500"
                      }
                      className="w-full h-full object-cover"
                      alt={product.title}
                    />
                    <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-black text-white border-2 border-black px-2 py-1 font-black text-[9px] sm:text-[10px] uppercase shadow-[2px_2px_0px_black]">
                      Vendido
                    </div>
                  </div>
                  <div className="p-3 sm:p-4 flex flex-col gap-3 sm:gap-4 flex-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                      <h3 className="font-black uppercase text-[11px] sm:text-sm truncate line-through">
                        {product.title}
                      </h3>
                      <span className="font-black italic text-xs sm:text-sm">
                        €{Number(product.price).toFixed(2)}
                      </span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full h-8 sm:h-9 text-[10px] sm:text-xs mt-auto border-2 border-black"
                      disabled
                    >
                      Artículo Vendido
                    </Button>
                  </div>
                </div>
              ))
            )}
          </>
        )}

        {/* === TAB: COMPRAS === */}
        {activeTab === "Compras" && (
          <>
            {purchasedProducts.length === 0 ? (
              <div className="col-span-full py-12 text-center border-2 md:border-[3px] border-black border-dashed bg-white rounded-xl">
                <p className="text-xl font-black uppercase">Sin Compras</p>
                <p className="text-gray-500 font-bold mt-2 text-xs uppercase">
                  No has realizado ninguna compra en el archivo.
                </p>
              </div>
            ) : (
              purchasedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col bg-white overflow-hidden group border-2 md:border-[3px] border-black rounded-xl shadow-[4px_4px_0px_black]"
                >
                  {/* Purchase Card Layout */}
                  <div className="h-40 sm:h-64 border-b-2 border-black relative">
                    <img
                      src={product.images?.[0]}
                      className="w-full h-full object-cover"
                      alt={product.title}
                    />
                  </div>
                  <div className="p-3 sm:p-4 flex flex-col gap-3 sm:gap-4 flex-1">
                    <h3 className="font-black uppercase text-[11px] sm:text-sm truncate">
                      {product.title}
                    </h3>
                    <Button
                      variant="default"
                      size="sm"
                      className="w-full h-8 sm:h-9 text-[10px] sm:text-xs mt-auto"
                    >
                      Ver Detalles de Compra
                    </Button>
                  </div>
                </div>
              ))
            )}
          </>
        )}

        {/* === TAB: FAVORITOS === */}
        {activeTab === "Favoritos" && (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-center border-2 md:border-[3px] border-black border-dashed bg-white rounded-xl">
            <Heart size={32} className="mb-4 text-gray-300" />
            <p className="text-xl font-black uppercase">Tus Favoritos</p>
            <p className="text-gray-500 font-bold mt-2 text-xs uppercase mb-6">
              Todos tus artículos guardados están en tu archivo personal.
            </p>
            <Button className="border-2 border-black shadow-[4px_4px_0px_black]">
              <Link href="/favorites">Ir a Favoritos</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
