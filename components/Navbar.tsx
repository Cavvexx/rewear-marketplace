import Link from "next/link";
import { ShoppingBag, Search, PlusCircle, User, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b-2 border-black py-4">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-8 px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-brand border-2 border-black p-1.5 rounded-lg shadow-[3px_3px_0px_black]">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <span className="text-2xl font-black uppercase italic tracking-tighter">REWEAR</span>
        </Link>

        <div className="flex-1 max-w-md relative hidden md:block">
          <Input placeholder="Search gems..." className="pl-12" />
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-gray-400" />
        </div>

        <div className="flex items-center gap-4">
          <Button variant="default" size="sm" className="hidden sm:flex"><PlusCircle /> Sell</Button>
          <div className="flex items-center gap-2 border-l-2 border-black pl-4">
            <Link href="/favorites" className="p-2 hover:bg-gray-100 rounded-lg"><Heart /></Link>
            <Link href="/profile" className="p-2 hover:bg-gray-100 rounded-lg"><User /></Link>
          </div>
        </div>
      </div>
    </nav>
  );
}