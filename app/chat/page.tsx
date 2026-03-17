"use client"
import React, { useState } from 'react';
import { Send, MoreVertical, ArrowLeft } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from 'next/link';

export default function ChatPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="max-w-[1400px] mx-auto sm:px-6 sm:py-8 lg:py-12">
      
      {/* Contenedor principal con altura fija calculada */}
      <div className="flex h-[calc(100dvh-72px)] sm:h-[75vh] min-h-[500px] bg-white sm:border-2 md:border-[3px] sm:border-black sm:rounded-xl sm:shadow-[6px_6px_0px_black] overflow-hidden">
        
        {/* Sidebar: Lista de conversaciones */}
        <aside className={`${isChatOpen ? 'hidden' : 'flex'} md:flex w-full md:w-1/3 md:min-w-[300px] border-r-0 md:border-r-[3px] border-black flex-col bg-white`}>
          <div className="p-5 md:p-6 border-b-2 border-black bg-gray-50 shrink-0">
            <h2 className="font-black uppercase italic text-lg md:text-xl">Mensajes</h2>
          </div>
          <div className="flex-1 overflow-y-auto no-scrollbar">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                onClick={() => setIsChatOpen(true)}
                className={`p-4 md:p-5 border-b-2 border-black/5 cursor-pointer hover:bg-brand/10 transition-colors ${i === 1 ? 'bg-brand/20' : ''}`}
              >
                <div className="flex justify-between items-start mb-1">
                  <p className="font-black uppercase text-xs truncate pr-2">Retro_Vibes_99</p>
                  <span className="text-[9px] font-bold text-gray-500 shrink-0">12:30</span>
                </div>
                <p className="text-[10px] font-bold text-gray-600 uppercase truncate leading-none mt-1">
                  ¿El 501 sigue disponible?
                </p>
              </div>
            ))}
          </div>
        </aside>

        {/* Ventana de Chat */}
        <main className={`${isChatOpen ? 'flex' : 'hidden'} md:flex flex-1 flex-col bg-gray-50/30 w-full relative`}>
          
          {/* Header fijo */}
          <header className="p-3 sm:p-4 border-b-2 border-black bg-white flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2 sm:gap-3">
              <button 
                onClick={() => setIsChatOpen(false)} 
                className="md:hidden p-2 -ml-2 hover:bg-gray-100 rounded-lg active:scale-95 transition-transform" 
              >
                <ArrowLeft size={20} />
              </button>
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand border-2 border-black flex items-center justify-center font-black shadow-[2px_2px_0px_black] shrink-0">
                R
              </div>
              <div className="min-w-0">
                <p className="font-black uppercase text-xs sm:text-sm truncate">Retro_Vibes_99</p>
                <p className="text-[9px] sm:text-[10px] font-bold text-green-500 uppercase italic leading-none mt-0.5">En línea</p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg"><MoreVertical size={18}/></button>
          </header>

          {/* Banner de producto fijo */}
          <div className="p-2 sm:p-3 bg-white border-b-2 border-black flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 pr-2">
              <div className="w-10 h-10 border-2 border-black rounded-md overflow-hidden bg-gray-200 shrink-0">
                <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=100" className="w-full h-full object-cover" alt="Item" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs font-black uppercase truncate">Levi's 501 Vintage</p>
                <p className="text-xs sm:text-sm font-black italic">€45.00</p>
              </div>
            </div>
            <Button size="sm" variant="default" className="h-8 text-[9px] px-3 shrink-0">
               <Link href="/checkout">Comprar</Link>
            </Button>
          </div>

          {/* ÁREA DE MENSAJES: Es la única que hace scroll */}
          <div className="flex-1 p-4 sm:p-6 space-y-4 overflow-y-auto flex flex-col bg-[#f8f9fa]">
            <div className="max-w-[85%] bg-black text-white p-3 rounded-2xl rounded-bl-none border-2 border-black shadow-[3px_3px_0px_var(--color-brand)]">
              <p className="font-bold text-[11px] uppercase tracking-tight">¡Hola! Sigue disponible.</p>
            </div>
            <div className="max-w-[85%] bg-white p-3 rounded-2xl rounded-br-none border-2 border-black shadow-[3px_3px_0px_black] self-end">
              <p className="font-bold text-[11px] uppercase tracking-tight">¿Puedo ir mañana?</p>
            </div>
          </div>

          {/* FOOTER: Ajustado para estar siempre abajo con mínimo padding */}
          <footer className="p-2 sm:p-4 bg-white border-t-2 border-black shrink-0">
            <div className="flex gap-2 max-w-4xl mx-auto">
              {/* h-10 para que sea más compacto en móvil */}
              <Input placeholder="Escribe..." className="shadow-none focus-visible:shadow-none bg-gray-50 h-10 md:h-12" />
              <Button className="px-4 sm:px-8 h-10 md:h-12 shrink-0">
                <Send className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}