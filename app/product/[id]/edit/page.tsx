"use client"
import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Camera, Trash2, Save, ArrowLeft, Info, AlertTriangle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { updateProduct } from "@/app/actions/updateProduct";
import { deleteProduct } from "@/app/actions/deleteProduct";
import { UploadZone } from "@/components/UploadZone";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;
  
  // Database States
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    title: "", price: "", description: "", category: "",
    condition: "", brand: "", size: "", location: "", status: "AVAILABLE",
  });

  // Fetch product data on load
  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await fetch(`/api/products/${productId}`);
        if (response.ok) {
          const data = await response.json();
          setFormData({
            title: data.title || "", price: data.price?.toString() || "",
            description: data.description || "", category: data.category || "",
            condition: data.condition || "", brand: data.brand || "",
            size: data.size || "", location: data.location || "",
            status: data.status || "AVAILABLE",
          });
          setImages(data.images || []);
        }
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setIsLoading(false);
      }
    }
    if (productId) fetchProduct();
  }, [productId]);

  // Handle Updates
  async function handleSubmit(formDataToSubmit: FormData) {
    setIsSaving(true);
    formDataToSubmit.append("images", JSON.stringify(images));
    const result = await updateProduct(productId, formDataToSubmit);
    if (result?.error) {
      alert(result.error);
      setIsSaving(false);
    }
  }

  // Handle Deletion
  async function handleDelete() {
    if (!confirm("¿Estás seguro de que quieres eliminar este producto?")) return;
    setIsDeleting(true);
    const result = await deleteProduct(productId);
    if (result?.error) {
      alert(result.error);
      setIsDeleting(false);
    } else {
      router.push("/profile");
    }
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-32 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    // Responsive padding added
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-16">
      
      {/* Header with Back Button */}
      <header className="mb-8 md:mb-12 flex items-center justify-between">
        <div>
          <Link href="/profile" className="flex items-center gap-2 text-[10px] md:text-xs font-black uppercase mb-4 hover:text-brand transition-colors w-fit">
            <ArrowLeft size={14} /> Volver al Inventario
          </Link>
          {/* Text scales down, inline-block on span prevents shadow clipping on wrap */}
          <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter">
            Editar <span className="bg-brand px-2 sm:px-3 border-2 border-black shadow-[4px_4px_0px_black] inline-block mt-2 sm:mt-0">Artículo.</span>
          </h1>
        </div>
        <div className="hidden md:block text-right">
           <p className="text-[10px] font-black uppercase text-gray-400">ID del Artículo</p>
           <p className="font-mono font-bold text-sm">#{productId.slice(0, 8).toUpperCase()}</p>
        </div>
      </header>

      <form action={handleSubmit} className="space-y-8 md:space-y-12">
        
        {/* Photo Management */}
        <section className="space-y-3 sm:space-y-4">
          <label className="font-black uppercase text-xs sm:text-sm">Actualizar Fotos</label>
          <UploadZone onImagesChange={setImages} images={images} />
        </section>

        {/* Core Details */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          <div className="space-y-2 sm:space-y-4">
            <label className="font-black uppercase text-xs sm:text-sm">Título del Artículo</label>
            <Input 
              name="title"
              className="h-10 sm:h-12"
              value={formData.title} 
              onChange={(e) => setFormData({...formData, title: e.target.value})} 
              required
              minLength={3}
            />
          </div>
          <div className="space-y-2 sm:space-y-4">
            <label className="font-black uppercase text-xs sm:text-sm">Precio (€)</label>
            <Input 
              name="price"
              type="number" 
              className="h-10 sm:h-12"
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
              required
              min={1}
              step="0.01"
            />
          </div>
          <div className="space-y-2 sm:space-y-4">
            <label className="font-black uppercase text-xs sm:text-sm">Categoría</label>
            <select 
              name="category"
              className="w-full h-10 sm:h-12 border-2 border-black rounded-xl px-3 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_#00f5d4] transition-all"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              required
            >
              <option value="">Seleccionar...</option>
              <option value="TOPS">Tops</option>
              <option value="BOTTOMS">Bottoms</option>
              <option value="OUTERWEAR">Outerwear</option>
              <option value="DRESSES">Dresses</option>
              <option value="SHOES">Shoes</option>
              <option value="ACCESSORIES">Accessories</option>
            </select>
          </div>
          <div className="space-y-2 sm:space-y-4">
            <label className="font-black uppercase text-xs sm:text-sm">Condición</label>
            <select 
              name="condition"
              className="w-full h-10 sm:h-12 border-2 border-black rounded-xl px-3 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_#00f5d4] transition-all"
              value={formData.condition}
              onChange={(e) => setFormData({...formData, condition: e.target.value})}
              required
            >
              <option value="">Seleccionar...</option>
              <option value="NEW">Nuevo</option>
              <option value="LIKE_NEW">Como Nuevo</option>
              <option value="GOOD">Bueno</option>
              <option value="FAIR">Regular</option>
            </select>
          </div>
          <div className="space-y-2 sm:space-y-4">
            <label className="font-black uppercase text-xs sm:text-sm">Talla</label>
            <Input 
              name="size"
              className="h-10 sm:h-12"
              value={formData.size} 
              onChange={(e) => setFormData({...formData, size: e.target.value})} 
              required 
            />
          </div>
          <div className="space-y-2 sm:space-y-4">
            <label className="font-black uppercase text-xs sm:text-sm">Marca (Opcional)</label>
            <Input 
              name="brand"
              className="h-10 sm:h-12"
              value={formData.brand} 
              onChange={(e) => setFormData({...formData, brand: e.target.value})} 
            />
          </div>
          <div className="space-y-2 sm:space-y-4 md:col-span-2">
            <label className="font-black uppercase text-xs sm:text-sm">Ubicación</label>
            <Input 
              name="location"
              className="h-10 sm:h-12"
              value={formData.location} 
              onChange={(e) => setFormData({...formData, location: e.target.value})} 
              required 
            />
          </div>
          <div className="space-y-2 sm:space-y-4 md:col-span-2">
            <label className="font-black uppercase text-xs sm:text-sm">Descripción</label>
            <textarea 
              name="description"
              className="w-full h-28 sm:h-32 border-2 border-black rounded-xl p-3 sm:p-4 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_#00f5d4] transition-all resize-y text-sm sm:text-base"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              required
              minLength={10}
            />
          </div>
          <div className="space-y-2 sm:space-y-4">
            <label className="font-black uppercase text-xs sm:text-sm">Estado</label>
            <select 
              name="status"
              className="w-full h-10 sm:h-12 border-2 border-black rounded-xl px-3 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_#00f5d4] transition-all"
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
            >
              <option value="AVAILABLE">Disponible</option>
              <option value="PENDING">Pendiente</option>
              <option value="SOLD">Vendido</option>
            </select>
          </div>
        </section>

        {/* Warning Zone */}
        <section className="neo-card p-4 sm:p-6 bg-red-50 border-2 border-red-200">
          <div className="flex items-start gap-3 sm:gap-4">
            <AlertTriangle className="shrink-0 mt-0.5 sm:mt-1 text-red-500 w-5 h-5 sm:w-6 sm:h-6" />
            <div className="flex-1">
              <p className="font-black uppercase text-xs sm:text-sm text-red-600">Zona de Peligro</p>
              <p className="text-[9px] sm:text-[10px] font-bold uppercase text-red-500/60 mb-3 sm:mb-4 leading-tight sm:leading-normal">Eliminar este artículo es permanente y no se puede deshacer.</p>
              <Button 
                type="button" 
                onClick={handleDelete}
                disabled={isDeleting}
                variant="outline" 
                className="w-full sm:w-auto border-red-500 text-red-600 hover:bg-red-500 hover:text-white h-9 sm:h-10 text-[10px] sm:text-xs"
              >
                {isDeleting ? "Eliminando..." : "Eliminar Anuncio"}
              </Button>
            </div>
          </div>
        </section>

        {/* Footer Actions */}
        {/* Changed to column layout on mobile to stack the info text and buttons properly */}
        <footer className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6 md:gap-4 border-t-2 border-black pt-6 md:pt-8">
          <div className="flex items-center gap-2 text-gray-400 w-full justify-center md:justify-start">
             <Info size={16} className="shrink-0" />
             <p className="text-[9px] sm:text-[10px] font-black uppercase text-center md:text-left">Modo Edición</p>
          </div>
          {/* Stacked buttons on mobile */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full md:w-auto">
            <Link href="/profile" className="w-full sm:w-auto">
              <Button type="button" variant="outline" className="w-full sm:w-auto px-8 h-12">Cancelar</Button>
            </Link>
            <Button type="submit" disabled={isSaving} className="w-full sm:w-auto px-8 md:px-12 h-12 flex items-center justify-center gap-2">
              <Save size={18} /> {isSaving ? "Actualizando..." : "Actualizar"}
            </Button>
          </div>
        </footer>
      </form>
    </div>
  );
}