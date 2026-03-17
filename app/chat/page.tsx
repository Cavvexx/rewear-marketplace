"use client"
import React from 'react';
import { Send, MapPin, Tag, MoreVertical } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ChatPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-8">
      <div className="neo-card flex h-[75vh] bg-white overflow-hidden border-[3px]">
        
        {/* Sidebar: Conversation List */}
        <aside className="w-1/3 border-r-[3px] border-black hidden md:flex flex-col">
          <div className="p-6 border-b-2 border-black bg-gray-50">
            <h2 className="font-black uppercase italic text-xl">Messages</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`p-5 border-b-2 border-black/5 cursor-pointer hover:bg-brand/10 transition-colors ${i === 1 ? 'bg-brand/20' : ''}`}>
                <div className="flex justify-between items-start mb-1">
                  <p className="font-black uppercase text-xs">Retro_Vibes_99</p>
                  <span className="text-[9px] font-bold text-gray-400">12:30</span>
                </div>
                <p className="text-[10px] font-bold text-gray-600 uppercase truncate leading-none">
                  Is the 501 still available for pick up?
                </p>
              </div>
            ))}
          </div>
        </aside>

        {/* Main: Chat Window */}
        <main className="flex-1 flex flex-col bg-gray-50/30">
          {/* Chat Header */}
          <header className="p-4 border-b-2 border-black bg-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand border-2 border-black flex items-center justify-center font-black shadow-[2px_2px_0px_black]">R</div>
              <div>
                <p className="font-black uppercase text-xs">Retro_Vibes_99</p>
                <p className="text-[9px] font-bold text-green-500 uppercase italic leading-none">Online</p>
              </div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg"><MoreVertical size={18}/></button>
          </header>

          {/* Product Shortcut Banner (Like Wallapop) */}
          <div className="p-3 bg-white border-b-2 border-black flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-black rounded-md overflow-hidden bg-gray-200">
                <img src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=100" className="w-full h-full object-cover" alt="Item" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase leading-none">Levi's 501 Vintage</p>
                <p className="text-[12px] font-black italic">€45.00</p>
              </div>
            </div>
            <Button size="sm" variant="default" className="h-8 text-[10px]">Buy Item</Button>
          </div>

          {/* Message Area */}
          <div className="flex-1 p-6 space-y-4 overflow-y-auto flex flex-col">
            <div className="max-w-[80%] bg-black text-white p-4 rounded-2xl rounded-bl-none border-2 border-black shadow-[4px_4px_0px_var(--color-brand)]">
              <p className="font-bold text-xs uppercase tracking-tight">Hey! Yes, it's still available. I'm in Madrid Center.</p>
            </div>
            <div className="max-w-[80%] bg-white p-4 rounded-2xl rounded-br-none border-2 border-black shadow-[4px_4px_0px_black] self-end">
              <p className="font-bold text-xs uppercase tracking-tight">Awesome. Can I pick it up tomorrow afternoon?</p>
            </div>
          </div>

          {/* Input Area */}
          <footer className="p-6 bg-white border-t-2 border-black">
            <div className="flex gap-4">
              <Input placeholder="Type your message..." className="shadow-none focus-visible:shadow-none" />
              <Button className="px-8"><Send size={18} /></Button>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}