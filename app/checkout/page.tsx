"use client"
import React from 'react';
import { ShieldCheck, Truck, CreditCard, Lock } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CheckoutPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-12">
      <h1 className="text-5xl font-black uppercase italic tracking-tighter mb-12">
        Final <span className="bg-brand px-3 border-2 border-black shadow-[4px_4px_0px_black]">Review.</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-start">
        
        {/* Left: Forms */}
        <div className="space-y-8">
          {/* Shipping Section */}
          <section className="neo-card p-8 bg-white border-[3px]">
            <h2 className="flex items-center gap-3 font-black uppercase italic text-xl mb-6">
              <Truck size={24} className="text-brand" /> Shipping Address
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400">Full Name</label>
                <Input placeholder="Alex Gomez" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400">Phone</label>
                <Input placeholder="+34 600 000 000" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-[10px] font-black uppercase text-gray-400">Street Address</label>
                <Input placeholder="Calle de la Luna, 12, 4B" />
              </div>
            </div>
          </section>

          {/* Payment Section */}
          <section className="neo-card p-8 bg-white border-[3px]">
            <h2 className="flex items-center gap-3 font-black uppercase italic text-xl mb-6">
              <CreditCard size={24} className="text-brand" /> Payment Method
            </h2>
            <div className="space-y-6">
              <div className="p-4 border-2 border-black rounded-xl flex items-center justify-between bg-brand/5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-black rounded flex items-center justify-center text-white font-bold text-[10px]">VISA</div>
                  <p className="font-bold uppercase text-sm">•••• 4242</p>
                </div>
                <button className="text-[10px] font-black uppercase underline">Change</button>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Lock size={14} />
                <p className="text-[10px] font-black uppercase italic">Encrypted Secure Checkout</p>
              </div>
            </div>
          </section>
        </div>

        {/* Right: Sticky Receipt */}
        <aside className="lg:sticky lg:top-24 space-y-6">
          <div className="neo-card p-8 bg-black text-white border-[3px] border-black shadow-[8px_8px_0px_#00f5d4]">
            <h3 className="font-black uppercase italic text-xl mb-8 border-b border-white/20 pb-4">Order Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-xs font-bold uppercase text-white/60">
                <span>Vintage Levi's 501</span>
                <span>€45.00</span>
              </div>
              <div className="flex justify-between text-xs font-bold uppercase text-white/60">
                <span>Shipping</span>
                <span>€4.90</span>
              </div>
              <div className="flex justify-between text-xs font-bold uppercase text-white/60">
                <span>Buyer Protection</span>
                <span>€2.50</span>
              </div>
            </div>
            <div className="flex justify-between items-end border-t-2 border-brand pt-6 mb-8">
              <span className="font-black uppercase text-sm">Total</span>
              <span className="text-4xl font-black italic text-brand">€52.40</span>
            </div>
            <Button size="lg" className="w-full h-16 text-lg">Confirm & Pay</Button>
          </div>

          <div className="flex items-start gap-3 p-4 bg-accent/10 border-2 border-accent rounded-xl">
             <ShieldCheck className="text-accent shrink-0" />
             <p className="text-[10px] font-bold uppercase leading-tight">Your funds are protected. The seller only receives payment once you confirm the item is correct.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}