import { ShoppingBag, Instagram, Twitter, Github } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-24 border-t-4 border-brand pt-16 pb-8">
      <div className="max-w-[1600px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="bg-brand text-black p-1 rounded-md border-2 border-white shadow-[2px_2px_0px_white]">
              <ShoppingBag size={24} />
            </div>
            <span className="text-3xl font-black uppercase italic tracking-tighter">REWEAR</span>
          </div>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-relaxed">
            Curating the future by archiving the past. High-fidelity second-hand marketplace for the bold.
          </p>
        </div>

        {/* Links */}
        {["Marketplace", "Support", "Legal"].map((title, i) => (
          <div key={title} className="space-y-4">
            <h4 className="font-black uppercase italic text-sm text-brand">{title}</h4>
            <ul className="space-y-2">
              {[1, 2, 3].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-[10px] font-black uppercase text-gray-500 hover:text-white transition-colors">
                    Link Reference 0{link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-[1600px] mx-auto px-6 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[9px] font-black uppercase text-gray-600">
          © 2026 REWEAR SYSTEM // Built for Engineers by Engineers
        </p>
        <div className="flex gap-6">
          <Instagram className="w-5 h-5 text-gray-500 hover:text-brand cursor-pointer" />
          <Twitter className="w-5 h-5 text-gray-500 hover:text-brand cursor-pointer" />
          <Github className="w-5 h-5 text-gray-500 hover:text-brand cursor-pointer" />
        </div>
      </div>
    </footer>
  );
}