import React from 'react';
import { DollarSign, ShoppingBag, Users, TrendingUp, Sparkles, ArrowUpRight, Package, MessageSquare } from 'lucide-react';
import { Product, Order, Customer } from '../types';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  customers: Customer[];
  setActiveTab: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  orders,
  customers,
  setActiveTab,
}) => {
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalProfit = orders.reduce((sum, o) => sum + o.totalProfit, 0);
  const totalProducts = products.length;
  const totalOrders = orders.length;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-900/50 via-purple-900/30 to-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> AI Marketing Studio Aktif
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Dashboard Reseller AllinOne Market
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Sistem otomatis untuk mengelola toko online, melacak pesanan WhatsApp, dan menghasilkan materi promosi AI instan dalam hitungan detik.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            onClick={() => setActiveTab('ai_caption')}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" /> Bikin Caption AI
          </button>
          <button
            onClick={() => setActiveTab('produk')}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 transition-all flex items-center gap-2"
          >
            <Package className="w-4 h-4" /> Kelola Produk
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Omzet</span>
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-extrabold text-white tabular-nums">
              Rp {totalRevenue.toLocaleString('id-ID')}
            </div>
            <span className="text-xs text-emerald-400 font-medium flex items-center gap-1 mt-1">
              <ArrowUpRight className="w-3 h-3" /> +12.5% dari bulan lalu
            </span>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Keuntungan Bersih</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-extrabold text-emerald-400 tabular-nums">
              Rp {totalProfit.toLocaleString('id-ID')}
            </div>
            <span className="text-xs text-slate-400 font-medium mt-1 block">
              Margin rata-rata 35%
            </span>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Pesanan</span>
            <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-extrabold text-white tabular-nums">
              {totalOrders} <span className="text-xs font-normal text-slate-400">Order</span>
            </div>
            <span className="text-xs text-violet-400 font-medium mt-1 block">
              Siap kirim via kurir
            </span>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Pelanggan</span>
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-extrabold text-white tabular-nums">
              {customers.length} <span className="text-xs font-normal text-slate-400">Orang</span>
            </div>
            <span className="text-xs text-blue-400 font-medium mt-1 block">
              Database aktif WhatsApp
            </span>
          </div>
        </div>
      </div>

      {/* Quick AI Tools Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div 
          onClick={() => setActiveTab('ai_foto')}
          className="group bg-slate-900 hover:bg-slate-850 p-6 rounded-2xl border border-slate-800 hover:border-indigo-500/50 transition-all cursor-pointer space-y-3"
        >
          <div className="w-12 h-12 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">AI Product Photo Studio</h3>
          <p className="text-sm text-slate-400">
            Ubah background foto produk supplier menjadi studio profesional berkelas tanpa ribet.
          </p>
        </div>

        <div 
          onClick={() => setActiveTab('ai_video')}
          className="group bg-slate-900 hover:bg-slate-850 p-6 rounded-2xl border border-slate-800 hover:border-violet-500/50 transition-all cursor-pointer space-y-3"
        >
          <div className="w-12 h-12 rounded-xl bg-violet-600/20 text-violet-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">AI Video & Reels Studio</h3>
          <p className="text-sm text-slate-400">
            Buat skrip video vertikal siap rekam untuk TikTok dan Instagram Reels lengkap dengan hook & CTA.
          </p>
        </div>

        <div 
          onClick={() => setActiveTab('ai_caption')}
          className="group bg-slate-900 hover:bg-slate-850 p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/50 transition-all cursor-pointer space-y-3"
        >
          <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
            <TrendingUp className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">AI Caption & Hashtag</h3>
          <p className="text-sm text-slate-400">
            Hasilkan caption jualan persuasif yang menghipnotis pembeli dalam hitungan detik.
          </p>
        </div>
      </div>
    </div>
  );
};
