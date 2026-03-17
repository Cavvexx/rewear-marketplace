"use client"
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Github, Mail } from "lucide-react";
import Link from "next/link";
import { login } from "@/app/actions/auth";
import { useAppStore } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [error, setError] = useState("");
  
  // Bring in Zustand
  const setUser = useAppStore((state) => state.setUser);

  useEffect(() => {
    if (session) {
      router.push("/");
    }
  }, [session, router]);

  if (status === "loading" || session) {
    return null;
  }

  async function handleSubmit(formData: FormData) {
    const result = await login(formData);
    
    if (result?.error) {
      setError(result.error);
    } else if (result?.success) {
      // 1. Instantly update Zustand store
      setUser({
        id: formData.get("email") as string, 
        name: null,
        email: formData.get("email") as string,
      });

      // 2. Hard redirect to sync the NextAuth cache and stop the loop!
      window.location.href = "/profile"; 
    }
  }

  return (
    // Outer container with padding for mobile
    <div className="min-h-[80vh] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      
      {/* Main Container: Split Layout */}
      <div className="w-full max-w-5xl bg-white border-2 md:border-[3px] border-black rounded-2xl shadow-[6px_6px_0px_black] md:shadow-[12px_12px_0px_black] overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Image Banner (Hidden on mobile, visible on md+) */}
        <div className="hidden md:block md:w-1/2 border-r-[3px] border-black relative bg-brand">
          <img 
            src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=800" 
            alt="Archivo Vintage" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          />
          {/* Decorative neo-brutalist badge on top of the image */}
          <div className="absolute bottom-8 left-8 bg-white border-2 border-black p-4 shadow-[4px_4px_0px_black]">
            <h3 className="font-black uppercase italic text-2xl">REWEAR.</h3>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Archivo Original</p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-1/2 p-6 sm:p-10 lg:p-14 flex flex-col justify-center bg-white">
          <header className="text-center md:text-left mb-8 md:mb-10">
            <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-2">
              Bienvenido de <span className="text-brand">Vuelta.</span>
            </h2>
            <p className="text-[10px] sm:text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">
              Entra al archivo
            </p>
          </header>

          <form action={handleSubmit} className="space-y-5 sm:space-y-6">
            {error && (
              <div className="bg-red-100 border-2 border-red-500 text-red-700 px-4 py-3 rounded-xl font-bold text-sm">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-[10px] sm:text-xs font-black uppercase tracking-wider">Correo Electrónico</label>
              <Input name="email" type="email" placeholder="alex@ingeniero.com" className="h-10 sm:h-12 border-2 border-black" required />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] sm:text-xs font-black uppercase tracking-wider">Contraseña</label>
                <Link href="/forgot-password" className="text-[9px] sm:text-[10px] font-black uppercase underline italic hover:text-brand transition-colors">
                  ¿La olvidaste?
                </Link>
              </div>
              <Input name="password" type="password" placeholder="••••••••" className="h-10 sm:h-12 border-2 border-black" required />
            </div>
            
            <Button type="submit" className="w-full h-12 sm:h-14 mt-2 sm:mt-4 text-sm sm:text-base font-black uppercase tracking-wide">
              Iniciar Sesión
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8 sm:my-10">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t-2 border-black/10"></span>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-[9px] sm:text-[10px] font-black uppercase text-gray-400 tracking-wider">
                O continúa con
              </span>
            </div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
            <Button variant="outline" size="sm" type="button" className="h-10 sm:h-12 border-2 border-black text-xs sm:text-sm">
              <Github className="w-4 h-4 sm:w-5 sm:h-5 mr-2" /> Github
            </Button>
            <Button variant="outline" size="sm" type="button" className="h-10 sm:h-12 border-2 border-black text-xs sm:text-sm">
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 mr-2" /> Google
            </Button>
          </div>

          {/* Sign Up Section */}
          <div className="text-center mt-2 md:mt-4">
            <p className="text-[10px] sm:text-xs font-bold uppercase text-gray-500">
              ¿No tienes una cuenta?{" "}
              <Link href="/signup" className="text-black font-black underline hover:text-brand transition-colors">
                Regístrate
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}