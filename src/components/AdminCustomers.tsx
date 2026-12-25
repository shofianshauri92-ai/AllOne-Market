import React from 'react';
import { Users, MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { Customer } from '../types';

interface AdminCustomersProps {
  customers: Customer[];
}

export const AdminCustomers: React.FC<AdminCustomersProps> = ({ customers }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-white">Database Pelanggan</h1>
        <p className="text-sm text-slate-400">Daftar pelanggan setia yang pernah berbelanja di toko Anda.</p>
      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase tracking-wider bg-slate-950/50">
                <th className="p-4">Nama & No HP</th>
                <th className="p-4">Alamat</th>
                <th className="p-4">Total Order</th>
                <th className="p-4">Total Belanja</th>
                <th className="p-4 text-right">Chat WhatsApp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-sm">
              {customers.map(cust => (
                <tr key={cust.id} className="hover:bg-slate-850/50 transition-colors">
                  <td className="p-4">
                    <span className="font-semibold text-white block">{cust.name}</span>
                    <span className="text-xs text-slate-400">{cust.phone}</span>
                  </td>
                  <td className="p-4 text-xs text-slate-300">
                    {cust.address}
                  </td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 text-xs font-semibold">
                      {cust.totalOrders} Pesanan
                    </span>
                  </td>
                  <td className="p-4 font-bold text-white tabular-nums">
                    Rp {cust.totalSpent.toLocaleString('id-ID')}
                  </td>
                  <td className="p-4 text-right">
                    <a
                      href={`https://wa.me/${cust.phone}?text=Halo%20kak%20${encodeURIComponent(cust.name)},%20terima%20kasih%20telah%20menjadi%20pelanggan%20setia%20AllinOne%20Market.%20Ada%20promo%20menarik%20minggu%20ini!`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl transition-all"
                    >
                      <MessageCircle className="w-4 h-4" /> Sapa Pelanggan
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
