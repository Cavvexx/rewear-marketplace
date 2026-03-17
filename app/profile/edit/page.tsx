"use client"
import React, { useState, useEffect, useRef } from 'react';
import { Camera, Save, ArrowLeft, User, Mail, Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { getCurrentUser, updateProfile, updateAvatar } from '@/app/actions/updateProfile';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function EditProfile() {
  const router = useRouter();
  const { data: session, update: updateSession } = useSession();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [userData, setUserData] = useState<{
    name: string;
    email: string;
    bio: string | null;
    avatar: string | null;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadUser();
  }, []);

  async function loadUser() {
    try {
      const user = await getCurrentUser();
      if (!user) {
        router.push('/login');
        return;
      }
      setUserData({
        name: user.name || '',
        email: user.email,
        bio: user.bio || '',
        avatar: user.avatar || null,
      });
    } catch (err) {
      console.error('Failed to load user:', err);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      
      if (data.error) {
        setError(data.error);
        return;
      }

      const result = await updateAvatar(data.url);
      
      if (result.error) {
        setError(result.error);
      } else {
        setUserData(prev => prev ? { ...prev, avatar: data.url } : null);
        await updateSession({ image: data.url });
      }
    } catch (err) {
      setError('Failed to upload avatar');
    } finally {
      setIsUploading(false);
    }
  }

  async function handleSubmit(formData: FormData) {
    setIsSaving(true);
    setError('');
    setSuccess('');

    const result = await updateProfile(formData);
    
    if (result.error) {
      setError(result.error);
    } else {
      setSuccess('Perfil actualizado correctamente');
      await updateSession({ name: result.user?.name });
      setTimeout(() => router.push('/profile'), 1500);
    }
    setIsSaving(false);
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const userInitial = userData?.name?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <header className="mb-8 md:mb-12">
        <Link href="/profile" className="flex items-center gap-2 text-[10px] md:text-xs font-black uppercase mb-4 hover:text-brand transition-colors w-fit">
          <ArrowLeft size={14} /> Volver al Panel
        </Link>
        <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter leading-none">
          Editar <span className="bg-brand px-2 sm:px-3 border-2 border-black shadow-[4px_4px_0px_black] inline-block mt-2 sm:mt-0">Perfil.</span>
        </h1>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-8 md:gap-12">
        <section className="space-y-6 flex flex-col items-center md:items-stretch">
          <div className="relative group w-40 md:w-full mx-auto md:mx-0">
            <div className="w-full aspect-square bg-brand border-[4px] border-black rounded-full flex items-center justify-center text-5xl md:text-6xl font-black shadow-[6px_6px_0px_black] overflow-hidden">
              {userData?.avatar ? (
                <img src={userData.avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                userInitial
              )}
              {isUploading && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-white animate-spin" />
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 active:opacity-100 flex flex-col items-center justify-center text-white transition-opacity cursor-pointer"
              disabled={isUploading}
            >
              <Camera size={32} />
              <span className="text-[10px] font-black uppercase mt-2">Actualizar</span>
            </button>
          </div>
        </section>

        <form action={handleSubmit} className="space-y-6 md:space-y-8">
          {error && (
            <div className="bg-red-100 border-2 border-red-500 text-red-700 px-4 py-3 rounded-lg font-bold text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-100 border-2 border-green-500 text-green-700 px-4 py-3 rounded-lg font-bold text-sm">
              {success}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="space-y-2">
              <label className="text-[10px] md:text-xs font-black uppercase flex items-center gap-2">
                <User size={12} /> Nombre Completo
              </label>
              <Input 
                name="name" 
                placeholder="Alex Gómez" 
                defaultValue={userData?.name} 
                className="h-10 md:h-12" 
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] md:text-xs font-black uppercase flex items-center gap-2">
                <Mail size={12} /> Correo Electrónico
              </label>
              <Input 
                type="email" 
                placeholder="alex@email.com" 
                defaultValue={userData?.email} 
                className="h-10 md:h-12" 
                disabled
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[10px] md:text-xs font-black uppercase">Biografía / Descripción</label>
              <textarea 
                name="bio"
                className="w-full h-28 md:h-32 border-2 border-black rounded-xl p-3 md:p-4 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_#00f5d4] transition-all text-sm md:text-base resize-y"
                placeholder="Cuéntale a la comunidad sobre ti..."
                defaultValue={userData?.bio || ''}
              />
            </div>
          </div>

          <footer className="flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-4 border-t-2 border-black pt-6 md:pt-8">
            <Link href="/profile" className="w-full sm:w-auto">
              <Button variant="outline" className="w-full px-8 h-12">Descartar Cambios</Button>
            </Link>
            <Button 
              className="w-full sm:w-auto px-12 h-12 flex items-center justify-center gap-2" 
              disabled={isSaving || isUploading}
            >
              <Save size={18} /> 
              {isSaving ? 'Guardando...' : 'Sincronizar Perfil'}
            </Button>
          </footer>
        </form>
      </div>
    </div>
  );
}
