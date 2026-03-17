"use client"
import React from 'react';
import { Users, AlertTriangle, TrendingUp, Package, ShieldAlert, Check, X } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Volume', value: '€128.4k', icon: TrendingUp, color: 'bg-brand' },
    { label: 'Active Listings', value: '1,240', icon: Package, color: 'bg-accent' },
    { label: 'New Users', value: '84', icon: Users, color: 'bg-white' },
    { label: 'Reports', value: '12', icon: AlertTriangle, color: 'bg-red-400' },
  ];

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-12">
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-6xl font-black uppercase italic tracking-tighter leading-none">
            Control <span className="bg-black text-white px-3 shadow-[4px_4px_0px_var(--color-brand)]">Center.</span>
          </h1>
          <p className="font-bold text-gray-400 uppercase tracking-widest mt-4 italic">System Status: Optimal</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" size="sm">Download Logs</Button>
          <Button size="sm" className="bg-red-400">Maintenance Mode</Button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat) => (
          <div key={stat.label} className={`neo-card p-6 ${stat.color} flex flex-col gap-4 border-[3px]`}>
            <div className="flex justify-between items-start">
              <stat.icon className="w-8 h-8" />
              <span className="text-[10px] font-black uppercase bg-black text-white px-2 py-0.5 rounded">Live</span>
            </div>
            <div>
              <p className="text-4xl font-black italic leading-none mb-1">{stat.value}</p>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-70">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Moderation Table */}
      <section className="neo-card bg-white border-[3px] overflow-hidden">
        <div className="p-6 border-b-2 border-black bg-gray-50 flex justify-between items-center">
          <h2 className="font-black uppercase italic text-xl flex items-center gap-2">
            <ShieldAlert size={20} /> Content Moderation
          </h2>
          <span className="text-[10px] font-black uppercase underline cursor-pointer">View All</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-black bg-gray-100">
                <th className="p-4 font-black uppercase text-xs">Item</th>
                <th className="p-4 font-black uppercase text-xs">Seller</th>
                <th className="p-4 font-black uppercase text-xs">Reason</th>
                <th className="p-4 font-black uppercase text-xs">Date</th>
                <th className="p-4 font-black uppercase text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3].map((i) => (
                <tr key={i} className="border-b-2 border-black/5 hover:bg-brand/5 transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-200 border-2 border-black rounded" />
                      <span className="font-bold text-xs uppercase italic truncate max-w-[150px]">Suspect Luxury Watch</span>
                    </div>
                  </td>
                  <td className="p-4 font-bold text-xs uppercase">User_8829</td>
                  <td className="p-4">
                    <span className="bg-red-100 text-red-600 border border-red-200 px-2 py-0.5 rounded text-[9px] font-black uppercase">Possible Scam</span>
                  </td>
                  <td className="p-4 font-bold text-xs text-gray-400 italic">2026-03-17</td>
                  <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 border-2 border-black rounded bg-brand shadow-[2px_2px_0px_black] active:shadow-none translate-y-[-2px] active:translate-y-0 transition-all"><Check size={14}/></button>
                      <button className="p-2 border-2 border-black rounded bg-white shadow-[2px_2px_0px_black] active:shadow-none translate-y-[-2px] active:translate-y-0 transition-all"><X size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}