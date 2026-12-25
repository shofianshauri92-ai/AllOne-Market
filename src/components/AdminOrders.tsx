import React from 'react';
import { ShoppingBag, MessageCircle, CheckCircle, Truck, Clock, XCircle } from 'lucide-react';
import { Order } from '../types';

interface AdminOrdersProps {
  orders: Order[];
  updateOrderStatus: (id: string, status: Order['status']) => void;
}

export const AdminOrders: React.FC<AdminOrdersProps> = ({ orders, updateOrderStatus }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-white">Pengelolaan Pesanan (Orders)</h1>
        <p className="text-sm text-slate-400">Daftar pesanan pelanggan dari toko online WhatsApp.</p>
      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase tracking-wider bg-slate-950/50">
                <th className="p-4">ID & Waktu</th>
                <th className="p-4">Pelanggan</th>
                <th className="p-4">Produk Pesanan</th>
                <th className="p-4">Total & Profit</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Aksi & WhatsApp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-sm">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-slate-850/50 transition-colors">
                  <td className="p-4">
                    <span className="font-bold text-indigo-400 block">{order.id}</span>
                    <span className="text-xs text-slate-500">{order.createdAt}</span>
                  </td>
                  <td className="p-4">
                    <span className="font-semibold text-white block">{order.customerName}</span>
                    <span className="text-xs text-slate-400">{order.customerPhone}</span>
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="text-xs text-slate-300">
                          • {item.productName} ({item.quantity}x)
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="font-bold text-white tabular-nums">Rp {order.totalAmount.toLocaleString('id-ID')}</div>
                    <div className="text-xs text-emerald-400 font-semibold tabular-nums">Profit: +Rp {order.totalProfit.toLocaleString('id-ID')}</div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                      order.status === 'Selesai' ? 'bg-emerald-500/15 text-emerald-400' :
                      order.status === 'Dikirim' ? 'bg-blue-500/15 text-blue-400' :
                      order.status === 'Diproses' ? 'bg-amber-500/15 text-amber-400' : 'bg-slate-500/15 text-slate-400'
                    }`}>
                      {order.status === 'Selesai' && <CheckCircle className="w-3 h-3" />}
                      {order.status === 'Dikirim' && <Truck className="w-3 h-3" />}
                      {order.status === 'Diproses' && <Clock className="w-3 h-3" />}
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as any)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
                      >
                        <option value="Masuk">Masuk</option>
                        <option value="Diproses">Diproses</option>
                        <option value="Dikirim">Dikirim</option>
                        <option value="Selesai">Selesai</option>
                        <option value="Dibatalkan">Dibatalkan</option>
                      </select>

                      <a
                        href={`https://wa.me/${order.customerPhone}?text=Halo%20kak%20${encodeURIComponent(order.customerName)},%20terima%20kasih%20telah%20berbelanja%20di%20AllinOne%20Market.%20Pesanan%20${order.id}%20statusnya%20saat%20ini:%20*${order.status}*.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-all"
                        title="Kirim Update ke WhatsApp Pembeli"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    </div>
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
