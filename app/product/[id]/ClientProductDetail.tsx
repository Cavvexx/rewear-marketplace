"use client";

import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  MessageCircle,
  Heart,
  Share2,
  ShieldCheck,
  Star,
  ArrowUpRight,
  BadgeCheck,
  X,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { getProductBuyers, updateProductStatus, finalizePurchase } from "@/app/actions/messages";

export default function ClientProductDetail({ product }: { product: any }) {
  const [selectedImg, setSelectedImg] = useState(0);
  const [isSeller, setIsSeller] = useState(false);
  const [buyers, setBuyers] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedBuyer, setSelectedBuyer] = useState<string | null>(null);
  const [isMarkingSold, setIsMarkingSold] = useState(false);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [statusType, setStatusType] = useState<'AVAILABLE' | 'RESERVED' | 'SOLD'>('SOLD');
  
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (session?.user?.id && product.sellerId === session.user.id) {
      setIsSeller(true);
      loadBuyers();
    }
  }, [session, product.sellerId]);

  async function loadBuyers() {
    try {
      const b = await getProductBuyers(product.id);
      setBuyers(b as any[]);
    } catch (error) {
      console.error('Failed to load buyers:', error);
    }
  }

  async function handleMarkAsSold() {
    if (!selectedBuyer) return;
    
    setIsMarkingSold(true);
    try {
      const result = await updateProductStatus(product.id, statusType, selectedBuyer);
      if (result.success) {
        window.location.reload();
      } else {
        alert(result.error || 'Failed to update status');
      }
    } catch (error) {
      console.error('Failed to update status:', error);
    } finally {
      setIsMarkingSold(false);
      setShowModal(false);
    }
  }

  async function handleUnreserve() {
    // Filter out the seller from buyers list
    const otherBuyers = buyers.filter((b: any) => b.id !== session?.user?.id);
    
    if (otherBuyers.length === 0) {
      alert("No hay compradores para notificar");
      return;
    }
    setIsMarkingSold(true);
    try {
      // Unreserve - notify only the actual buyer (not the seller)
      const result = await updateProductStatus(product.id, 'AVAILABLE', otherBuyers[0].id);
      if (result.success) {
        window.location.reload();
      } else {
        alert(result.error || 'Failed to unreserve');
      }
    } catch (error) {
      console.error('Failed to unreserve:', error);
    } finally {
      setIsMarkingSold(false);
    }
  }

  async function handleFinalizePurchase() {
    setIsFinalizing(true);
    try {
      const result = await finalizePurchase(product.id);
      if (result.success) {
        window.location.reload();
      } else {
        alert(result.error || 'Failed to finalize purchase');
      }
    } catch (error) {
      console.error('Failed to finalize purchase:', error);
    } finally {
      setIsFinalizing(false);
    }
  }

  const isBuyer = product.buyerId === session?.user?.id;

  const images = product.images?.length > 0 
    ? product.images 
    : ["https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800"];

  const categoryLabels: Record<string, string> = {
    TOPS: "Tops",
    BOTTOMS: "Bottoms", 
    OUTERWEAR: "Outerwear",
    DRESSES: "Dresses",
    SHOES: "Shoes",
    ACCESSORIES: "Accessories",
  };
  const categoryKey = product.category as string;
  const categoryLabel = categoryLabels[categoryKey] || product.category;

  const conditionLabels: Record<string, string> = {
    NEW: "Nuevo",
    LIKE_NEW: "Como Nuevo",
    GOOD: "Bueno",
    FAIR: "Regular",
  };
  const conditionKey = product.condition as string;
  const conditionLabel = conditionLabels[conditionKey] || product.condition;

  const sellerInitials = product.seller?.name 
    ? product.seller.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  const getStatusBadge = () => {
    if (product.status === "RESERVED") {
      return (
        <div className="absolute top-4 left-4 z-20">
          <div className="bg-white text-black border-2 sm:border-[3px] border-black px-3 py-1.5 shadow-[3px_3px_0px_#eab308] sm:shadow-[4px_4px_0px_#eab308]">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest">Reservado</span>
          </div>
        </div>
      );
    }
    if (product.status === "SOLD") {
      return (
        <div className="absolute top-4 left-4 z-20">
          <div className="bg-black text-white border-2 sm:border-[3px] border-black px-3 py-1.5 shadow-[3px_3px_0px_#ef4444] sm:shadow-[4px_4px_0px_#ef4444]">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest">Vendido</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          
          {/* Left: Image Gallery */}
          <div className="space-y-4 sm:space-y-6">
            <div className="neo-card aspect-square overflow-hidden bg-white border-[3px] relative shadow-[6px_6px_0px_black] md:shadow-[8px_8px_0px_black]">
              {getStatusBadge()}
              <img
                src={images[selectedImg]}
                className="w-full h-full object-cover"
                alt={product.title}
              />
            </div>
            
            {/* CORRECCIÓN: py-3 px-2 y -mx-2 para dar espacio al border y scale sin que overflow-x-auto lo recorte */}
            <div className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar py-3 px-2 -mx-2">
              {images.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className={`w-20 h-20 sm:w-24 sm:h-24 shrink-0 neo-card overflow-hidden border-2 transition-transform ${selectedImg === i ? "border-brand scale-105" : "border-black opacity-60"}`}
                >
                  <img
                    src={img}
                    className="w-full h-full object-cover"
                    alt={`Miniatura ${i + 1}`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col gap-6 sm:gap-8">
            <header>
              <div className="flex justify-between items-start mb-4">
                <span className="bg-black text-white px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-md mt-1">
                  {categoryLabel} / {conditionLabel}
                </span>
                <div className="flex gap-2">
                  <button className="p-2 border-2 border-black rounded-lg hover:bg-brand transition-colors active:translate-y-px">
                    <Heart size={20} className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button className="p-2 border-2 border-black rounded-lg hover:bg-brand transition-colors active:translate-y-px">
                    <Share2 size={20} className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none">
                {product.brand && <span className="text-brand">{product.brand}</span>} {product.title}
              </h1>
            </header>

            {/* Price & Action Box */}
            <div className="neo-card p-5 sm:p-8 bg-white border-[3px] shadow-[6px_6px_0px_black] md:shadow-[8px_8px_0px_black] flex flex-col gap-5 sm:gap-6">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-black uppercase text-gray-400 mb-0.5 sm:mb-1">
                    Precio Actual
                  </p>
                  <p className="text-4xl sm:text-5xl font-black italic">€{product.price?.toFixed(2)}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase text-gray-400 mb-0.5 sm:mb-1">
                    Ubicación
                  </p>
                  <p className="font-bold text-xs sm:text-base uppercase">{product.location}</p>
                </div>
              </div>

              {isSeller ? (
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {product.status === "RESERVED" ? (
                    <>
                      <Button 
                        size="lg" 
                        className="h-14 sm:h-16 w-full text-sm sm:text-base bg-red-500 text-white hover:bg-red-600 border-2 border-black"
                        onClick={async () => {
                          if (buyers.length > 0) {
                            await handleUnreserve();
                          } else {
                            alert("No hay compradores para notificar");
                          }
                        }}
                      >
                        <X className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Quitar Reserva
                      </Button>
                      <Button 
                        size="lg" 
                        className="h-14 sm:h-16 w-full text-sm sm:text-base bg-black text-white hover:bg-gray-800 border-2 border-black"
                        onClick={() => { setStatusType('SOLD'); setShowModal(true); }}
                      >
                        <Check className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Vender
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button 
                        size="lg" 
                        className="h-14 sm:h-16 w-full text-sm sm:text-base bg-[#facc15] text-black hover:bg-yellow-500 border-2 border-black"
                        onClick={() => { setStatusType('RESERVED'); setShowModal(true); }}
                        disabled={product.status === "SOLD"}
                      >
                        <Check className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Reservar
                      </Button>
                      <Button 
                        size="lg" 
                        className="h-14 sm:h-16 w-full text-sm sm:text-base bg-black text-white hover:bg-gray-800 border-2 border-black"
                        onClick={() => { setStatusType('SOLD'); setShowModal(true); }}
                        disabled={product.status === "SOLD"}
                      >
                        <Check className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Vender
                      </Button>
                    </>
                  )}
                </div>
              ) : product.status === "SOLD" ? (
                <Button size="lg" className="h-14 sm:h-16 w-full text-sm sm:text-base bg-gray-400 border-2 border-gray-400 cursor-not-allowed" disabled>
                  <Check className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Producto Vendido
                </Button>
              ) : product.status === "RESERVED" && isBuyer ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  <Button 
                    size="lg" 
                    className="h-14 sm:h-16 w-full text-sm sm:text-base bg-black text-white hover:bg-gray-800 border-2 border-black"
                    onClick={handleFinalizePurchase}
                    disabled={isFinalizing}
                  >
                    <Check className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> {isFinalizing ? 'Finalizando...' : 'Finalizar Compra'}
                  </Button>
                  <Link href={`/chat?productId=${product.id}&sellerId=${product.sellerId}`} className="flex-1 flex">
                    <Button variant="outline" size="lg" className="h-14 sm:h-16 sm:text-lg w-full border-2 border-black">
                      <MessageCircle className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Chat
                    </Button>
                  </Link>
                </div>
              ) : product.status === "RESERVED" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  <Button size="lg" className="h-14 sm:h-16 w-full text-sm sm:text-base bg-[#facc15] text-black border-2 border-black cursor-not-allowed opacity-70" disabled>
                    <Check className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Reservado
                  </Button>
                  <Link href={`/chat?productId=${product.id}&sellerId=${product.sellerId}`} className="flex-1 flex">
                    <Button variant="outline" size="lg" className="h-14 sm:h-16 sm:text-lg w-full border-2 border-black">
                      <MessageCircle className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Chat
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  <Link href={"/checkout"} className="flex-1 flex">
                    <Button size="lg" className="h-14 sm:h-16 w-full text-sm sm:text-base border-2 border-black">
                      <ShoppingCart className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Comprar Ahora
                    </Button>
                  </Link>
                  <Link href={`/chat?productId=${product.id}&sellerId=${product.sellerId}`} className="flex-1 flex">
                    <Button variant="outline" size="lg" className="h-14 sm:h-16 sm:text-lg w-full border-2 border-black">
                      <MessageCircle className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> Chat
                    </Button>
                  </Link>
                </div>
              )}
            </div>

            {/* SELLER PROFILE PREVIEW */}
            <Link href={`/seller/${product.seller?.name || "user"}`} className="group block">
              <div className="neo-card p-4 sm:p-5 bg-white border-[3px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-brand/5 transition-colors shadow-[4px_4px_0px_black]">
                <div className="flex items-center gap-4 sm:gap-5 w-full">
                  <div className="relative shrink-0">
                    {product.seller?.avatar ? (
                      <img 
                        src={product.seller.avatar} 
                        alt={product.seller.name || "Seller"}
                        className="w-14 h-14 sm:w-16 sm:h-16 border-[3px] border-black rounded-full object-cover shadow-[3px_3px_0px_black] group-hover:translate-x-px group-hover:translate-y-px group-hover:shadow-none transition-all"
                      />
                    ) : (
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-brand border-[3px] border-black rounded-full flex items-center justify-center font-black text-lg sm:text-xl shadow-[3px_3px_0px_black] group-hover:translate-x-px group-hover:translate-y-px group-hover:shadow-none transition-all">
                        {sellerInitials}
                      </div>
                    )}
                    <div className="absolute -bottom-1 -right-1 bg-accent border-2 border-black p-1 rounded-md shadow-[1px_1px_0px_black]">
                      <BadgeCheck size={14} strokeWidth={3} className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-black uppercase text-xs sm:text-sm mb-0.5 group-hover:text-brand transition-colors truncate">
                      {product.seller?.name || "Vendedor"}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <div className="flex items-center gap-1 bg-black text-white px-2 py-0.5 rounded text-[10px] shrink-0">
                        <Star size={10} className="fill-brand text-brand" />
                        <span className="font-black">5.0</span>
                      </div>
                      <span className="text-gray-400 font-bold uppercase text-[9px] tracking-tight whitespace-nowrap">
                        (0 reseñas)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 font-black uppercase text-[10px] italic group-hover:translate-x-1 transition-transform shrink-0">
                  Ver Tienda <ArrowUpRight size={14} />
                </div>
              </div>
            </Link>

            {/* Description */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className="font-black uppercase text-base sm:text-lg italic border-b-2 border-black pb-2">
                Descripción
              </h3>
              <p className="font-bold text-gray-600 leading-relaxed uppercase text-xs sm:text-sm">
                {product.description}
              </p>
            </div>

            {/* Trust Badge */}
            <div className="bg-brand/10 border-2 border-brand border-dashed p-3 sm:p-4 rounded-xl flex items-start sm:items-center gap-3 sm:gap-4">
              <ShieldCheck className="text-brand w-6 h-6 sm:w-8 sm:h-8 shrink-0 mt-0.5 sm:mt-0" />
              <div>
                <p className="font-black uppercase text-[11px] sm:text-xs leading-tight sm:leading-normal mb-0.5">
                  Protección al Comprador Activa
                </p>
                <p className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase leading-snug sm:leading-normal">
                  Tu dinero se retiene de forma segura hasta que recibes el artículo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for marking as sold */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="neo-card bg-white border-2 border-black rounded-xl shadow-[8px_8px_0px_black] max-w-md w-full max-h-[80vh] overflow-hidden flex flex-col">
            <div className="p-4 sm:p-6 border-b-2 border-black flex justify-between items-center">
              <h3 className="font-black uppercase text-lg">Actualizar Estado</h3>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4 sm:p-6 overflow-y-auto flex-1">
              {/* Status Type Selection */}
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setStatusType('RESERVED')}
                  className={`flex-1 py-2 px-4 border-2 rounded-lg font-black uppercase text-sm transition-all ${
                    statusType === 'RESERVED' 
                      ? 'border-black bg-[#facc15] text-black shadow-[2px_2px_0px_black]' 
                      : 'border-black/20 hover:border-black'
                  }`}
                >
                  Reservar
                </button>
                <button
                  onClick={() => setStatusType('SOLD')}
                  className={`flex-1 py-2 px-4 border-2 rounded-lg font-black uppercase text-sm transition-all ${
                    statusType === 'SOLD' 
                      ? 'border-black bg-black text-white shadow-[2px_2px_0px_black]' 
                      : 'border-black/20 hover:border-black'
                  }`}
                >
                  Vender
                </button>
              </div>

              <p className="font-bold text-sm mb-4">Selecciona el comprador:</p>
              
              {buyers.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <MessageCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="font-bold uppercase text-sm">No hay compradores</p>
                  <p className="text-xs mt-1">Los compradores deben chatear primero</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {buyers.map((buyer: any) => (
                    <button
                      key={buyer.id}
                      onClick={() => setSelectedBuyer(buyer.id)}
                      className={`w-full p-3 border-2 rounded-lg flex items-center gap-3 transition-all ${
                        selectedBuyer === buyer.id 
                          ? 'border-black bg-brand/20 shadow-[2px_2px_0px_black]' 
                          : 'border-black/20 hover:border-black'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-brand border-2 border-black flex items-center justify-center font-black">
                        {(buyer.name || 'U').charAt(0).toUpperCase()}
                      </div>
                      <div className="text-left flex-1">
                        <p className="font-black uppercase text-sm">{buyer.name || 'Usuario'}</p>
                      </div>
                      {selectedBuyer === buyer.id && (
                        <Check size={20} className="text-black" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 sm:p-6 border-t-2 border-black">
              <Button 
                className={`w-full h-12 border-2 border-black ${
                  statusType === 'SOLD' 
                  ? 'bg-black hover:bg-gray-800 text-white' 
                  : 'bg-[#facc15] hover:bg-yellow-500 text-black'
                }`}
                disabled={!selectedBuyer || isMarkingSold}
                onClick={handleMarkAsSold}
              >
                {isMarkingSold ? 'Actualizando...' : statusType === 'RESERVED' ? 'Confirmar Reserva' : 'Confirmar Venta'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}