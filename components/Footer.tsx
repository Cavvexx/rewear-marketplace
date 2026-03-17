"use client"
import { usePathname } from "next/navigation";
import { ShoppingBag, Instagram, Twitter, Github } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const pathname = usePathname();
  // Check if the current URL is the chat page
  const isChatPage = pathname.startsWith('/chat');

  return (
    // If it's the chat page, hide on mobile (hidden) but show on desktop (md:block). 
    // Otherwise, show normally with the top margin applied.
    <footer className={`bg-black text-white border-t-4 border-brand pt-12 md:pt-16 pb-8 ${isChatPage ? 'hidden md:block' : 'mt-16 md:mt-24 block'}`}>
      
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12 md:mb-16">
        
        {/* Brand Column */}
        <div className="space-y-4 md:space-y-6 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2">
            <div className="bg-brand text-black p-1 rounded-md border-2 border-white shadow-[2px_2px_0px_white]">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <span className="text-2xl sm:text-3xl font-black uppercase italic tracking-tighter">REWEAR</span>
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
            Curando el futuro archivando el pasado. Un mercado de segunda mano de alta fidelidad para los más atrevidos.
          </p>
        </div>

        {/* Links */}
        {["Mercado", "Soporte", "Legal"].map((title) => (
          <div key={title} className="space-y-3 md:space-y-4">
            <h4 className="font-black uppercase italic text-xs sm:text-sm text-brand">{title}</h4>
            <ul className="space-y-2">
              {[1, 2, 3].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-[10px] font-black uppercase text-gray-500 hover:text-white transition-colors">
                    Enlace de Referencia 0{link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Footer Section */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pt-6 md:pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
        <p className="text-[9px] sm:text-[10px] font-black uppercase text-gray-600 text-center md:text-left">
          © 2026 REWEAR SYSTEM // Construido para Ingenieros por Ingenieros
        </p>
        <div className="flex gap-4 sm:gap-6">
          <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 hover:text-brand cursor-pointer transition-colors" />
          <Twitter className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 hover:text-brand cursor-pointer transition-colors" />
          <Github className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 hover:text-brand cursor-pointer transition-colors" />
        </div>
      </div>
    </footer>
  );
}