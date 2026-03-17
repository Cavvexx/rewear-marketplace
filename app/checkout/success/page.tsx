import { CheckCircle, Package, ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <div className="inline-flex p-6 bg-brand rounded-full border-4 border-black shadow-[6px_6px_0px_black] mb-12 animate-bounce">
        <CheckCircle size={64} strokeWidth={3} />
      </div>
      
      <h1 className="text-6xl font-black uppercase italic tracking-tighter mb-4 leading-none">
        Order <span className="text-brand">Confirmed.</span>
      </h1>
      <p className="font-bold text-gray-500 uppercase tracking-widest mb-12">Manifest ID: #RW-99420-2026</p>

      <div className="neo-card p-8 bg-white border-[3px] text-left mb-12">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 border-2 border-black rounded-lg overflow-hidden bg-gray-100">
             <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=200" className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="font-black uppercase text-sm italic">Vintage Levi's 501</h3>
            <p className="text-[10px] font-bold text-gray-400 uppercase">Seller: RetroVault_Store</p>
          </div>
        </div>

        <div className="space-y-4 border-t-2 border-black/5 pt-6">
          <div className="flex items-center gap-3">
            <Package size={18} className="text-brand" />
            <p className="text-xs font-black uppercase">Next Step: Seller is preparing your shipment.</p>
          </div>
          <button className="flex items-center gap-2 text-[10px] font-black uppercase text-brand bg-black px-3 py-1.5 rounded-md self-start">
            Track Shipment <ExternalLink size={12} />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <Link href="/chat"><Button variant="outline" className="w-full md:w-auto px-8">Message Seller</Button></Link>
        <Link href="/"><Button className="w-full md:w-auto px-8 font-black uppercase flex items-center gap-2">Keep Exploring <ArrowRight size={18} /></Button></Link>
      </div>
    </div>
  );
}