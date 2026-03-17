"use client"
import { Camera, Plus, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AddListing() {
  return (
    // Reduced padding for mobile, kept spacious on desktop
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-16">
      
      {/* Title scales down to text-4xl on small screens and wraps cleanly */}
      <h1 className="text-4xl sm:text-5xl font-black uppercase italic tracking-tighter mb-8 md:mb-12 leading-none">
        Publica tus <span className="bg-brand px-2 sm:px-3 border-2 border-black shadow-[4px_4px_0px_black] inline-block mt-2 sm:mt-0">Joyas.</span>
      </h1>

      <form className="space-y-8 md:space-y-12">
        {/* Photo Upload Section */}
        <section className="space-y-4">
          <label className="font-black uppercase text-xs sm:text-sm flex items-center gap-2">
            Fotos <span className="text-gray-500 normal-case font-bold">(Máx 5)</span>
          </label>
          {/* Changed mobile grid to 3 columns so the squares don't get too massive */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 sm:gap-4">
            <div className="aspect-square border-4 border-dashed border-black rounded-2xl flex flex-col items-center justify-center bg-gray-50 hover:bg-brand/10 cursor-pointer transition-colors group">
              <Camera className="w-6 h-6 sm:w-8 sm:h-8 mb-1 sm:mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-[9px] sm:text-[10px] font-black uppercase text-center px-1">Añadir Foto</span>
            </div>
            {/* Added explicit neo-brutalist classes here instead of relying on a global .neo-card */}
            {[1, 2].map((i) => (
              <div key={i} className="aspect-square border-2 border-black rounded-2xl shadow-[4px_4px_0px_black] bg-gray-200 animate-pulse" />
            ))}
          </div>
        </section>

        {/* Details Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="space-y-3 md:space-y-4">
            <label className="font-black uppercase text-xs sm:text-sm tracking-wider">Título del Producto</label>
            <Input placeholder="ej. Camiseta Mundial 1994" className="w-full" />
          </div>
          <div className="space-y-3 md:space-y-4">
            <label className="font-black uppercase text-xs sm:text-sm tracking-wider">Precio (€)</label>
            <Input type="number" placeholder="0.00" className="w-full" />
          </div>
          <div className="space-y-3 md:space-y-4 md:col-span-2">
            <label className="font-black uppercase text-xs sm:text-sm tracking-wider">Descripción</label>
            <textarea 
              className="w-full h-32 border-2 border-black rounded-xl p-4 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_#00f5d4] transition-all resize-y text-sm sm:text-base"
              placeholder="Cuéntanos sobre el ajuste, estado e historia..."
            />
          </div>
        </section>

        {/* Categories / Listing Tip Section */}
        <section className="p-4 sm:p-6 bg-accent border-2 border-black rounded-xl shadow-[4px_4px_0px_black]">
          <div className="flex items-start gap-3 sm:gap-4">
            <Info className="shrink-0 w-5 h-5 sm:w-6 sm:h-6 mt-0.5" />
            <div>
              <p className="font-black uppercase text-xs sm:text-sm">Consejo de Venta</p>
              <p className="text-[10px] sm:text-xs font-bold uppercase text-black/70 mt-1">
                Los anuncios verificados con descripciones claras se venden un 40% más rápido en REWEAR.
              </p>
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        {/* On mobile, buttons stack and fill width (flex-col-reverse puts Publish on top). On desktop, they sit side-by-side on the right. */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-4 border-t-2 border-black pt-6 md:pt-8 pb-12 sm:pb-0">
          <Button variant="outline" className="w-full sm:w-auto">Guardar Borrador</Button>
          <Button size="lg" className="w-full sm:w-auto sm:px-12">Publicar Anuncio</Button>
        </div>
      </form>
    </div>
  );
}