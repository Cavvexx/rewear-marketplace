"use client"
import React from 'react';
import { Camera, Save, ArrowLeft, User, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function EditProfile() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      {/* Breadcrumb / Header */}
      <header className="mb-8 md:mb-12">
        <Link href="/profile" className="flex items-center gap-2 text-[10px] md:text-xs font-black uppercase mb-4 hover:text-brand transition-colors w-fit">
          <ArrowLeft size={14} /> Volver al Panel
        </Link>
        {/* Scaled text for mobile and added inline-block to the span so shadows don't break on wrap */}
        <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter leading-none">
          Editar <span className="bg-brand px-2 sm:px-3 border-2 border-black shadow-[4px_4px_0px_black] inline-block mt-2 sm:mt-0">Perfil.</span>
        </h1>
      </header>

      {/* Grid stacks to 1 column on mobile, 2 columns on md+ */}
      <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8 md:gap-12">
        
        {/* Left: Avatar Blueprint */}
        {/* Centered the avatar block on mobile so it doesn't stretch massively */}
        <section className="space-y-6 flex flex-col items-center md:items-stretch">
          <div className="relative group w-40 md:w-full mx-auto md:mx-0">
            <div className="w-full aspect-square bg-brand border-[4px] border-black rounded-full flex items-center justify-center text-5xl md:text-6xl font-black shadow-[6px_6px_0px_black]">
              A
            </div>
            {/* Added active:opacity-100 so mobile users can tap to see the overlay */}
            <button className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 active:opacity-100 flex flex-col items-center justify-center text-white transition-opacity cursor-pointer">
              <Camera size={32} />
              <span className="text-[10px] font-black uppercase mt-2">Actualizar</span>
            </button>
          </div>
          <div className="p-4 bg-accent/10 border-2 border-accent border-dashed rounded-xl text-center w-full max-w-[250px]">
            <p className="text-[10px] font-black uppercase leading-tight">Identidad verificada</p>
            <p className="text-[8px] font-bold text-gray-500 uppercase mt-1 italic">Última sinc: 2026-03-17</p>
          </div>
        </section>

        {/* Right: Personal Data Form */}
        <form className="space-y-6 md:space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="space-y-2">
              <label className="text-[10px] md:text-xs font-black uppercase flex items-center gap-2">
                <User size={12} /> Nombre Completo
              </label>
              <Input placeholder="Alex Gómez" defaultValue="Alex Gómez" className="h-10 md:h-12" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] md:text-xs font-black uppercase flex items-center gap-2">
                <Mail size={12} /> Correo Electrónico
              </label>
              <Input type="email" placeholder="alex@ingeniero.com" defaultValue="alex@ingeniero.com" className="h-10 md:h-12" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] md:text-xs font-black uppercase flex items-center gap-2">
                <MapPin size={12} /> Dirección de Envío
              </label>
              <Input placeholder="Madrid, España" defaultValue="Madrid, España" className="h-10 md:h-12" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] md:text-xs font-black uppercase">Biografía / Descripción</label>
              <textarea 
                className="w-full h-28 md:h-32 border-2 border-black rounded-xl p-3 md:p-4 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_#00f5d4] transition-all text-sm md:text-base resize-y"
                placeholder="Cuéntale a la comunidad sobre ti..."
                defaultValue="Ingeniero y cazador de joyas vintage. Enfocado en denim de los 90 y tecnología."
              />
            </div>
          </div>

          {/* Account Security Module */}
          <div className="neo-card p-5 md:p-6 bg-white border-[3px]">
            <h3 className="font-black uppercase text-xs md:text-sm italic mb-4 flex items-center gap-2">
              <ShieldCheck size={16} className="text-brand" /> Configuración de Seguridad
            </h3>
            {/* Switched to flex-col on mobile so buttons fill width */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <Button variant="outline" size="sm" className="w-full sm:w-auto text-[10px]">Restablecer Contraseña</Button>
              <Button variant="outline" size="sm" className="w-full sm:w-auto text-[10px]">Activar 2FA</Button>
            </div>
          </div>

          {/* Action Buttons */}
          {/* Stacked buttons on mobile (flex-col-reverse puts save on top) */}
          <footer className="flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-4 border-t-2 border-black pt-6 md:pt-8">
            {/* Applied full width to Link and Button for mobile screens */}
            <Link href="/profile" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full px-8 h-12">Descartar Cambios</Button>
            </Link>
            <Button className="w-full sm:w-auto px-12 h-12 flex items-center justify-center gap-2">
              <Save size={18} /> Sincronizar Perfil
            </Button>
          </footer>
        </form>
      </div>
    </div>
  );
}