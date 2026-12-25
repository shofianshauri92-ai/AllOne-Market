import React from 'react';
import { DollarSign, TrendingUp, ArrowUpRight, BarChart3 } from 'lucide-react';
import { Order } from '../types';

interface AdminFinanceProps {
  orders: Order[];
}

export const AdminFinance: React.FC<AdminFinanceProps> = ({ orders }) => {
  const totalOmzet = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const totalProfit = orders.reduce((sum, o) => sum + o.totalProfit, 0);
  const totalModal = totalOmzet - totalProfit;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-emerald-400" /> Keuangan & Laporan Penjualan
        </h1>
        <p className="text-sm text-slate-400">Analisis omzet, modal, dan keuntungan bersih reseller.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 uppercase font-medium">Total Omzet Penjualan</span>
          <div className="text-2xl font-extrabold text-white tabular-nums">Rp {totalOmzet.toLocaleString('id-ID')}</div>
          <span className="text-xs text-emerald-400 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> Dari {orders.length} pesanan sukses
          </span>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 uppercase font-medium">Total Modal Produk</span>
          <div className="text-2xl font-extrabold text-slate-300 tabular-nums">Rp {totalModal.toLocaleString('id-ID')}</div>
          <span className="text-xs text-slate-500">Dibayarkan ke supplier</span>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 uppercase font-medium">Keuntungan Bersih (Profit)</span>
          <div className="text-2xl font-extrabold text-emerald-400 tabular-nums">Rp {totalProfit.toLocaleString('id-ID')}</div>
          <span className="text-xs text-emerald-400 font-semibold">100% Hak Reseller</span>
        </div>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-white text-base">Riwayat Transaksi Masuk</h3>
        <div className="space-y-3">
          {orders.map(o => (
            <div key={o.id} className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800">
              <div>
                <span className="font-semibold text-white text-sm">{o.id} • {o.customerName}</span>
                <span className="text-xs text-slate-400 block">{o.createdAt} ({o.paymentMethod})</span>
              </div>
              <div className="text-right">
                <div className="font-bold text-white text-sm tabular-nums">Rp {o.totalAmount.toLocaleString('id-ID')}</div>
                <div className="text-xs text-emerald-400 tabular-nums">+Profit Rp {o.totalProfit.toLocaleString('id-ID')}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
