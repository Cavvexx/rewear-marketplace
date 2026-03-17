"use client"
import { Camera, Plus, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AddListing() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-5xl font-black uppercase italic tracking-tighter mb-12">
        List your <span className="bg-brand px-3 border-2 border-black shadow-[4px_4px_0px_black]">Gems.</span>
      </h1>

      <form className="space-y-12">
        {/* Photo Upload Section */}
        <section className="space-y-4">
          <label className="font-black uppercase text-sm flex items-center gap-2">
            Photos <span className="text-gray-400">(Max 5)</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="aspect-square border-4 border-dashed border-black rounded-2xl flex flex-col items-center justify-center bg-gray-50 hover:bg-brand/10 cursor-pointer transition-colors group">
              <Camera className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-black uppercase">Add Photo</span>
            </div>
            {[1, 2].map((i) => (
              <div key={i} className="aspect-square neo-card bg-gray-200 animate-pulse" />
            ))}
          </div>
        </section>

        {/* Details Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <label className="font-black uppercase text-sm">Product Title</label>
            <Input placeholder="e.g. 1994 World Cup Jersey" />
          </div>
          <div className="space-y-4">
            <label className="font-black uppercase text-sm">Price (€)</label>
            <Input type="number" placeholder="0.00" />
          </div>
          <div className="space-y-4 md:col-span-2">
            <label className="font-black uppercase text-sm">Description</label>
            <textarea 
              className="w-full h-32 border-2 border-black rounded-xl p-4 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_#00f5d4] transition-all"
              placeholder="Tell us about the fit, condition, and history..."
            />
          </div>
        </section>

        {/* Categories / Blueprint Selection */}
        <section className="neo-card p-6 bg-accent border-2">
          <div className="flex items-start gap-4">
            <Info className="shrink-0 mt-1" />
            <div>
              <p className="font-black uppercase text-sm">Listing Tip</p>
              <p className="text-[10px] font-bold uppercase text-black/60">Verified listings with clear descriptions sell 40% faster on REWEAR.</p>
            </div>
          </div>
        </section>

        <div className="flex justify-end gap-4 border-t-2 border-black pt-8">
          <Button variant="outline">Save Draft</Button>
          <Button size="lg" className="px-12">Publish Listing</Button>
        </div>
      </form>
    </div>
  );
}