"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Info, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UploadZone } from "@/components/UploadZone";
import { createProduct } from "@/app/actions/createProduct";

export default function AddListing() {
  const router = useRouter();
  const [images, setImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(formData: FormData) {
    if (images.length === 0) {
      setError("Please add at least one image");
      return;
    }

    formData.append("images", JSON.stringify(images));
    setIsSubmitting(true);
    setError("");

    try {
      const result = await createProduct(null, formData);
      if (result?.success && result.productId) {
        router.push(`/product/${result.productId}`);
      } else if (result?.error) {
        setError(result.error);
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setError(err.message || "Failed to create product");
      setIsSubmitting(false);
    }
  }

  return (
    // Reduced padding for mobile, kept spacious on desktop
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-16">
      
      {/* Title scales down to text-4xl on small screens and wraps cleanly */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase italic tracking-tighter mb-8 md:mb-12 leading-none">
        Publica tus <span className="bg-brand px-2 sm:px-4 border-2 md:border-[3px] border-black shadow-[4px_4px_0px_black] md:shadow-[6px_6px_0px_black] inline-block mt-2 sm:mt-0">Joyas.</span>
      </h1>

      <form action={handleSubmit} className="space-y-10 md:space-y-14">
        
        {/* Photo Upload Section */}
        <section className="space-y-4">
          <label className="font-black uppercase text-xs sm:text-sm tracking-wider border-b-2 border-black pb-1">Evidencia Visual</label>
          <UploadZone onImagesChange={setImages} images={images} />
        </section>

        {/* Details Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="space-y-2 md:space-y-3">
            <label className="font-black uppercase text-[10px] sm:text-xs tracking-widest text-gray-600">Título del Producto</label>
            <Input name="title" placeholder="ej. Camiseta Mundial 1994" className="w-full h-12 md:h-14 border-2 md:border-[3px] border-black bg-white focus-visible:shadow-[4px_4px_0px_0px_var(--color-brand)] transition-all" required minLength={3} maxLength={100} />
          </div>
          
          <div className="space-y-2 md:space-y-3">
            <label className="font-black uppercase text-[10px] sm:text-xs tracking-widest text-gray-600">Precio (€)</label>
            <Input name="price" type="number" placeholder="0.00" className="w-full h-12 md:h-14 border-2 md:border-[3px] border-black bg-white focus-visible:shadow-[4px_4px_0px_0px_var(--color-brand)] transition-all" required min={1} step="0.01" />
          </div>
          
          <div className="space-y-2 md:space-y-3">
            <label className="font-black uppercase text-[10px] sm:text-xs tracking-widest text-gray-600">Categoría</label>
            <select name="category" className="w-full h-12 md:h-14 border-2 md:border-[3px] border-black bg-white rounded-lg md:rounded-xl px-4 font-bold focus:outline-none focus-visible:shadow-[4px_4px_0px_0px_var(--color-brand)] transition-all appearance-none cursor-pointer" required>
              <option value="">Seleccionar...</option>
              <option value="TOPS">Tops</option>
              <option value="BOTTOMS">Bottoms</option>
              <option value="OUTERWEAR">Outerwear</option>
              <option value="DRESSES">Dresses</option>
              <option value="SHOES">Shoes</option>
              <option value="ACCESSORIES">Accessories</option>
            </select>
          </div>
          
          <div className="space-y-2 md:space-y-3">
            <label className="font-black uppercase text-[10px] sm:text-xs tracking-widest text-gray-600">Condición</label>
            <select name="condition" className="w-full h-12 md:h-14 border-2 md:border-[3px] border-black bg-white rounded-lg md:rounded-xl px-4 font-bold focus:outline-none focus-visible:shadow-[4px_4px_0px_0px_var(--color-brand)] transition-all appearance-none cursor-pointer" required>
              <option value="">Seleccionar...</option>
              <option value="NEW">Nuevo</option>
              <option value="LIKE_NEW">Como Nuevo</option>
              <option value="GOOD">Bueno</option>
              <option value="FAIR">Regular</option>
            </select>
          </div>
          
          <div className="space-y-2 md:space-y-3">
            <label className="font-black uppercase text-[10px] sm:text-xs tracking-widest text-gray-600">Talla</label>
            <Input name="size" placeholder="ej. M, 42, L" className="w-full h-12 md:h-14 border-2 md:border-[3px] border-black bg-white focus-visible:shadow-[4px_4px_0px_0px_var(--color-brand)] transition-all" required />
          </div>
          
          <div className="space-y-2 md:space-y-3">
            <label className="font-black uppercase text-[10px] sm:text-xs tracking-widest text-gray-600">Marca (Opcional)</label>
            <Input name="brand" placeholder="ej. Nike, Levi's" className="w-full h-12 md:h-14 border-2 md:border-[3px] border-black bg-white focus-visible:shadow-[4px_4px_0px_0px_var(--color-brand)] transition-all" />
          </div>
          
          <div className="space-y-2 md:space-y-3 md:col-span-2">
            <label className="font-black uppercase text-[10px] sm:text-xs tracking-widest text-gray-600">Ubicación</label>
            <Input name="location" placeholder="ej. Madrid, Barcelona" className="w-full h-12 md:h-14 border-2 md:border-[3px] border-black bg-white focus-visible:shadow-[4px_4px_0px_0px_var(--color-brand)] transition-all" required />
          </div>
          
          <div className="space-y-2 md:space-y-3 md:col-span-2">
            <label className="font-black uppercase text-[10px] sm:text-xs tracking-widest text-gray-600">Descripción</label>
            <textarea 
              name="description"
              className="w-full h-32 md:h-40 border-2 md:border-[3px] border-black bg-white rounded-lg md:rounded-xl p-4 font-bold focus:outline-none focus-visible:shadow-[4px_4px_0px_0px_var(--color-brand)] transition-all resize-y text-sm sm:text-base leading-relaxed"
              placeholder="Cuéntanos sobre el ajuste, estado e historia..."
              required minLength={10} maxLength={1000}
            />
          </div>
        </section>

        {/* Error Alert Box */}
        {error && (
          <div className="neo-card p-4 sm:p-5 bg-red-50 border-[3px] border-red-500 shadow-[6px_6px_0px_#ef4444] flex items-start gap-3">
            <AlertTriangle className="text-red-500 shrink-0 w-5 h-5 sm:w-6 sm:h-6" />
            <div>
              <p className="font-black uppercase text-xs sm:text-sm text-red-700">Error de Publicación</p>
              <p className="font-bold text-[10px] sm:text-xs text-red-600 mt-1 uppercase tracking-wider">{error}</p>
            </div>
          </div>
        )}

        {/* Categories / Listing Tip Section */}
        <section className="neo-card p-5 sm:p-8 bg-accent border-2 md:border-[3px] border-black shadow-[4px_4px_0px_black] md:shadow-[8px_8px_0px_black]">
          <div className="flex items-start gap-3 sm:gap-5">
            <div className="bg-black p-2 rounded-full shrink-0">
              <Info className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
            </div>
            <div>
              <p className="font-black uppercase text-sm sm:text-base italic">Consejo de Venta</p>
              <p className="text-[10px] sm:text-xs font-bold uppercase text-black/70 mt-2 leading-relaxed tracking-wide">
                Los anuncios verificados con descripciones claras y fotografías bien iluminadas se venden un 40% más rápido en el archivo.
              </p>
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        {/* On mobile, buttons stack and fill width (flex-col-reverse puts Publish on top). On desktop, they sit side-by-side on the right. */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-4 border-t-[3px] border-black pt-6 md:pt-10 pb-12 sm:pb-0">
          <Button type="button" variant="outline" className="w-full sm:w-auto h-14 border-2 md:border-[3px] border-black" disabled={isSubmitting}>
            Guardar Borrador
          </Button>
          <Button type="submit" size="lg" className="w-full sm:w-auto sm:px-12 h-14 text-sm sm:text-base shadow-[4px_4px_0px_black] md:shadow-[6px_6px_0px_black] hover:translate-x-[-2px] hover:translate-y-[-2px]" disabled={isSubmitting}>
            {isSubmitting ? "Procesando..." : "Publicar Anuncio"}
          </Button>
        </div>
      </form>
    </div>
  );
}