import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Github, Mail } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="w-full max-w-md neo-card p-10 bg-white border-[3px]">
        <header className="text-center mb-10">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-2">Welcome <span className="text-brand">Back.</span></h2>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Enter the archive</p>
        </header>

        <form className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase">Email Address</label>
            <Input type="email" placeholder="alex@engineer.com" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black uppercase">Password</label>
              <button className="text-[9px] font-black uppercase underline italic">Forgot?</button>
            </div>
            <Input type="password" placeholder="••••••••" />
          </div>
          <Button className="w-full h-14 mt-4 text-base">Sign In</Button>
        </form>

        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t-2 border-black/5"></span></div>
          <div className="relative flex justify-center text-[10px] font-black uppercase bg-white px-4 text-gray-400">Or continue with</div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button variant="outline" size="sm" className="h-12"><Github size={18} className="mr-2" /> Github</Button>
          <Button variant="outline" size="sm" className="h-12"><Mail size={18} className="mr-2" /> Google</Button>
        </div>
      </div>
    </div>
  );
}