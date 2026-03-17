import { Package, Heart, Settings, ShoppingBag, Plus } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-12 space-y-12">
      {/* Profile Header */}
      <section className="flex flex-col md:flex-row items-center gap-8 bg-white border-[3px] border-black p-10 rounded-2xl shadow-[8px_8px_0px_black]">
        <div className="w-32 h-32 bg-brand border-[3px] border-black rounded-full flex items-center justify-center text-5xl font-black shadow-[4px_4px_0px_black]">A</div>
        <div className="text-center md:text-left flex-1">
          <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-2">Alex Gomez</h2>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <span className="text-[10px] font-black uppercase bg-black text-white px-3 py-1 rounded-md">12 Sales</span>
            <span className="text-[10px] font-black uppercase bg-accent border-2 border-black px-3 py-1 rounded-md">⭐ 5.0 (28 Reviews)</span>
          </div>
        </div>
        <Button variant="outline" className="w-full md:w-auto"><Settings className="mr-2"/> Edit Profile</Button>
      </section>

      {/* Tabs / Navigation */}
      <div className="flex gap-4 border-b-2 border-black pb-4 overflow-x-auto no-scrollbar">
        {['My Listings', 'Sold', 'Purchases', 'Favorites'].map((tab, i) => (
          <button key={tab} className={`px-6 py-2 rounded-full border-2 border-black font-black uppercase text-xs whitespace-nowrap transition-all ${i === 0 ? 'bg-black text-white' : 'bg-white hover:bg-brand'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Listings Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
        {/* Add New Slot */}
        <div className="neo-card border-dashed border-4 flex flex-col items-center justify-center h-[350px] bg-gray-50 hover:bg-brand/5 cursor-pointer group">
          <div className="p-4 bg-brand rounded-full border-2 border-black group-hover:scale-110 transition-transform mb-4 shadow-[4px_4px_0px_black]">
            <Plus size={32} />
          </div>
          <p className="font-black uppercase text-sm italic">Post New Item</p>
        </div>

        {/* Existing Item */}
        {[1, 2].map((i) => (
          <div key={i} className="neo-card flex flex-col bg-white overflow-hidden group">
             <div className="h-64 border-b-2 border-black relative">
                <img src={`https://picsum.photos/seed/${i+100}/400/500`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" alt="Item" />
                <div className="absolute top-4 right-4 bg-white border-2 border-black px-2 py-1 font-black text-[10px] uppercase">Active</div>
             </div>
             <div className="p-4 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-black uppercase text-sm">Item Listing {i}</h3>
                  <span className="font-black italic">€25.00</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm">Edit</Button>
                  <Button variant="outline" size="sm" className="hover:bg-red-400">Delete</Button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}