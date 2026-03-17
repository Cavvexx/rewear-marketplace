"use client"
import { SearchX, RefreshCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function EmptyState() {
  return (
    <div className="w-full py-24 flex flex-col items-center text-center">
      <div className="neo-card p-8 bg-accent border-[3px] rotate-2 mb-8 shadow-[8px_8px_0px_black]">
        <SearchX size={64} className="text-black" />
      </div>
      
      <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-4">
        Archive <span className="bg-black text-white px-2">Empty.</span>
      </h2>
      <p className="max-w-xs mx-auto font-bold text-gray-500 uppercase text-[10px] tracking-widest leading-relaxed mb-8">
        Query returned 0 results. The item you are looking for might have been archived or sold.
      </p>

      <div className="flex gap-4">
        <Button variant="outline" onClick={() => window.location.reload()}>
          <RefreshCcw className="mr-2 w-4 h-4" /> Reset Filters
        </Button>
        <Link href="/">
          <Button>
            <Home className="mr-2 w-4 h-4" /> Go Home
          </Button>
        </Link>
      </div>
    </div>
  );
}