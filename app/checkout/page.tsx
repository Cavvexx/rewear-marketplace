"use client"
import React from 'react';
import { ShieldCheck, Truck, CreditCard, Lock } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from 'next/link';

export default function CheckoutPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 md:py-12">
      {/* Header text scaled for mobile to prevent overflow */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase italic tracking-tighter mb-8 md:mb-12 leading-none">
        Revisión <span className="bg-brand px-2 sm:px-3 border-2 border-black shadow-[4px_4px_0px_black] md:shadow-[6px_6px_0px_black] inline-block mt-2 sm:mt-0">Final.</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 md:gap-12 items-start">
        
        {/* Left: Forms */}
        <div className="space-y-6 md:space-y-8">
          
          {/* Shipping Section */}
          <section className="p-6 md:p-8 bg-white border-2 md:border-[3px] border-black rounded-xl shadow-[4px_4px_0px_black] md:shadow-[6px_6px_0px_black]">
            <h2 className="flex items-center gap-2 md:gap-3 font-black uppercase italic text-lg md:text-xl mb-4 md:mb-6">
              <Truck className="w-5 h-5 md:w-6 md:h-6 text-brand" /> Dirección de Envío
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-500 tracking-wider">Nombre Completo</label>
                <Input placeholder="Alex Gómez" className="w-full" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-500 tracking-wider">Teléfono</label>
                <Input placeholder="+34 600 000 000" className="w-full" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-black uppercase text-gray-500 tracking-wider">Dirección Postal</label>
                <Input placeholder="Calle de la Luna, 12, 4B, Madrid" className="w-full" />
              </div>
            </div>
          </section>

          {/* Payment Section */}
          <section className="p-6 md:p-8 bg-white border-2 md:border-[3px] border-black rounded-xl shadow-[4px_4px_0px_black] md:shadow-[6px_6px_0px_black]">
            <h2 className="flex items-center gap-2 md:gap-3 font-black uppercase italic text-lg md:text-xl mb-4 md:mb-6">
              <CreditCard className="w-5 h-5 md:w-6 md:h-6 text-brand" /> Método de Pago
            </h2>
            <div className="space-y-4 md:space-y-6">
              <div className="p-3 md:p-4 border-2 border-black rounded-xl flex items-center justify-between bg-brand/5 hover:bg-brand/10 transition-colors">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-7 md:w-12 md:h-8 bg-black rounded flex items-center justify-center text-white font-bold text-[9px] md:text-[10px]">VISA</div>
                  <p className="font-bold uppercase text-xs md:text-sm">•••• 4242</p>
                </div>
                <button className="text-[10px] font-black uppercase underline hover:text-brand transition-colors">Cambiar</button>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Lock size={14} className="shrink-0" />
                <p className="text-[9px] md:text-[10px] font-black uppercase italic">Pago Seguro Encriptado</p>
              </div>
            </div>
          </section>
        </div>

        {/* Right: Sticky Receipt */}
        <aside className="lg:sticky lg:top-24 space-y-4 md:space-y-6">
          <div className="p-6 md:p-8 bg-black text-white border-2 md:border-[3px] border-black rounded-xl shadow-[4px_4px_0px_#00f5d4] md:shadow-[8px_8px_0px_#00f5d4]">
            <h3 className="font-black uppercase italic text-lg md:text-xl mb-6 md:mb-8 border-b border-white/20 pb-4">Resumen del Pedido</h3>
            <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
              <div className="flex justify-between text-[10px] md:text-xs font-bold uppercase text-white/60">
                <span>Levi's 501 Vintage</span>
                <span>€45.00</span>
              </div>
              <div className="flex justify-between text-[10px] md:text-xs font-bold uppercase text-white/60">
                <span>Envío</span>
                <span>€4.90</span>
              </div>
              <div className="flex justify-between text-[10px] md:text-xs font-bold uppercase text-white/60">
                <span>Protección al Comprador</span>
                <span>€2.50</span>
              </div>
            </div>
            <div className="flex justify-between items-end border-t-2 border-brand pt-4 md:pt-6 mb-6 md:mb-8">
              <span className="font-black uppercase text-xs md:text-sm">Total</span>
              <span className="text-3xl md:text-4xl font-black italic text-brand">€52.40</span>
            </div>
            {/* Kept the button massive, just slightly adjusted mobile height */}
            <Link href={"/checkout/success"}>
            <Button variant="default" className="w-full h-14 md:h-16 text-base md:text-lg bg-white text-black hover:bg-gray-200">
              Confirmar y Pagar
            </Button>
            </Link>
          </div>

          <div className="flex items-start gap-3 p-4 bg-accent/10 border-2 border-accent rounded-xl">
             <ShieldCheck className="text-accent shrink-0 w-5 h-5" />
             <p className="text-[9px] md:text-[10px] font-bold uppercase leading-tight text-gray-600">
               Tus fondos están protegidos. El vendedor solo recibe el pago una vez que confirmas que el artículo es correcto.
             </p>
          </div>
        </aside>
      </div>
    </div>
  );
}