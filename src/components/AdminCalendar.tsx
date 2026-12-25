import React, { useState } from 'react';
import { Calendar, Sparkles, CheckCircle, Clock } from 'lucide-react';
import { ContentPlan } from '../types';
import { initialContentPlans } from '../data/initialData';

export const AdminCalendar: React.FC = () => {
  const [plans, setPlans] = useState<ContentPlan[]>(initialContentPlans);

  const toggleStatus = (id: string) => {
    setPlans(plans.map(p => {
      if (p.id === id) {
        const nextStatus = p.status === 'Draft' ? 'Disetujui' : p.status === 'Disetujui' ? 'Dipublikasi' : 'Draft';
        return { ...p, status: nextStatus };
      }
      return p;
    }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-400" /> Kalender Konten Promosi Mingguan
          </h1>
          <p className="text-sm text-slate-400">Jadwal konten otomatis yang disiapkan AI. Setujui atau ubah sesuai keinginan Anda.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map(plan => (
          <div key={plan.id} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-400 text-xs font-semibold">
                  {plan.day} • {plan.format}
                </span>
                <button
                  onClick={() => toggleStatus(plan.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 ${
                    plan.status === 'Dipublikasi' ? 'bg-emerald-500/15 text-emerald-400' :
                    plan.status === 'Disetujui' ? 'bg-blue-500/15 text-blue-400' : 'bg-amber-500/15 text-amber-400'
                  }`}
                >
                  {plan.status === 'Dipublikasi' && <CheckCircle className="w-3 h-3" />}
                  {plan.status !== 'Dipublikasi' && <Clock className="w-3 h-3" />}
                  {plan.status}
                </button>
              </div>

              <h3 className="text-base font-bold text-white">{plan.title}</h3>
              <span className="text-xs text-indigo-300 block font-medium">Produk: {plan.productName}</span>
              <p className="text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800 leading-relaxed">
                "{plan.caption}"
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
              <span>Status: {plan.status}</span>
              <button
                onClick={() => alert(`Konten untuk hari ${plan.day} siap dibagikan!`)}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition-all"
              >
                Gunakan Konten
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
