"use client";

import { useCallback, useRef, useState } from "react";

interface UploadZoneProps {
  onImagesChange: (images: string[]) => void;
  images: string[];
}

export function UploadZone({ onImagesChange, images }: UploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    
    if (images.length + files.length > 5) {
      alert("Maximum 5 images allowed");
      return;
    }

    setIsUploading(true);

    try {
      const uploadPromises = files.map(async (file) => {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          throw new Error("Upload failed");
        }

        const data = await response.json();
        return data.url;
      });

      const urls = await Promise.all(uploadPromises);
      const allImages = [...images, ...urls].slice(0, 5);
      onImagesChange(allImages);
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload images");
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onImagesChange(newImages);
  };

  return (
    <div className="space-y-4">
      <label className="font-black uppercase text-xs sm:text-sm flex items-center gap-2">
        Fotos <span className="text-gray-500 normal-case font-bold">(Máx 5)</span>
      </label>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 sm:gap-4">
        {images.length < 5 && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="aspect-square border-4 border-dashed border-black rounded-2xl flex flex-col items-center justify-center bg-gray-50 hover:bg-brand/10 cursor-pointer transition-colors group disabled:opacity-50"
          >
            {isUploading ? (
              <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <svg
                  className="w-6 h-6 sm:w-8 sm:h-8 mb-1 sm:mb-2 group-hover:scale-110 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                <span className="text-[9px] sm:text-[10px] font-black uppercase text-center px-1">
                  Añadir Foto
                </span>
              </>
            )}
          </button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />
        {images.map((img, i) => (
          <div key={i} className="aspect-square border-2 border-black rounded-2xl shadow-[4px_4px_0px_black] bg-gray-200 overflow-hidden relative group">
            <img src={img} alt={`Uploaded ${i + 1}`} className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => removeImage(i)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ))}
        {[...Array(Math.max(0, 5 - images.length - (images.length < 5 ? 1 : 0)))].map((_, i) => (
          images.length + (images.length < 5 ? 1 : 0) + i < 5 && (
            <div key={`empty-${i}`} className="aspect-square border-2 border-black rounded-2xl shadow-[4px_4px_0px_black] bg-gray-200 animate-pulse" />
          )
        ))}
      </div>
    </div>
  );
}
