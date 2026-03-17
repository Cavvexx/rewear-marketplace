"use client"
import { CheckCircle, Package, ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from "@/components/ui/button"; // Adjusted import path assuming it's local
import Link from "next/link";

export default function SuccessPage() {
  return (
    // Scaled padding for mobile (py-12) vs desktop (py-24)
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 md:py-24 text-center">
      
      {/* Scaled down the bounce icon slightly on small screens */}
      <div className="inline-flex p-4 md:p-6 bg-brand rounded-full border-[3px] md:border-4 border-black shadow-[4px_4px_0px_black] md:shadow-[6px_6px_0px_black] mb-8 md:mb-12 animate-bounce">
        <CheckCircle className="w-12 h-12 md:w-16 md:h-16" strokeWidth={3} />
      </div>
      
      {/* Title typography scales down on mobile to prevent overflow */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase italic tracking-tighter mb-3 md:mb-4 leading-none">
        Pedido <span className="text-brand">Confirmado.</span>
      </h1>
      <p className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-8 md:mb-12">
        ID del Pedido: #RW-99420-2026
      </p>

      {/* Replaced .neo-card with explicit responsive tailwind classes */}
      <div className="p-6 md:p-8 bg-white border-2 md:border-[3px] border-black rounded-xl shadow-[4px_4px_0px_black] md:shadow-[6px_6px_0px_black] text-left mb-8 md:mb-12">
        
        {/* Product Summary */}
        <div className="flex items-center gap-4 mb-6 md:mb-8">
          <div className="w-14 h-14 md:w-16 md:h-16 border-2 border-black rounded-lg overflow-hidden bg-gray-100 shrink-0">
             <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=200" className="w-full h-full object-cover" alt="Levi's 501 Vintage" />
          </div>
          <div>
            <h3 className="font-black uppercase text-sm md:text-base italic line-clamp-1">Levi's 501 Vintage</h3>
            <p className="text-[9px] md:text-[10px] font-bold text-gray-500 uppercase mt-0.5">Vendedor: RetroVault_Store</p>
          </div>
        </div>

        {/* Next Steps */}
        <div className="space-y-4 border-t-2 border-black/10 pt-5 md:pt-6">
          <div className="flex items-start md:items-center gap-3">
            <Package className="w-5 h-5 md:w-6 md:h-6 text-brand shrink-0 mt-0.5 md:mt-0" />
            <p className="text-[10px] md:text-xs font-black uppercase leading-tight md:leading-normal">
              Siguiente Paso: El vendedor está preparando tu envío.
            </p>
          </div>
          {/* Tracking Button */}
          <button className="flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase text-brand bg-black px-3 py-2 rounded-md hover:bg-black/80 transition-colors active:scale-95">
            Seguimiento del Envío <ExternalLink size={12} />
          </button>
        </div>
      </div>

      {/* Action Buttons using the asChild pattern! */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
        <Button variant="outline" className="w-full sm:w-auto px-8 h-12">
          <Link href="/chat">Contactar Vendedor</Link>
        </Button>
        <Button className="w-full sm:w-auto px-8 h-12">
          <Link href="/" className="flex items-center justify-center gap-2">
            Seguir Explorando <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
          </Link>
        </Button>
      </div>
    </div>
  );
}