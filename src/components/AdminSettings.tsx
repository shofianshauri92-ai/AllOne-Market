import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, Store, MessageCircle, Shield } from 'lucide-react';
import { StoreSettings } from '../types';

interface AdminSettingsProps {
  settings: StoreSettings;
  updateSettings: (newSettings: StoreSettings) => void;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({ settings, updateSettings }) => {
  const [storeName, setStoreName] = useState(settings.storeName);
  const [tagline, setTagline] = useState(settings.tagline);
  const [whatsappNumber, setWhatsappNumber] = useState(settings.whatsappNumber);
  const [adminName, setAdminName] = useState(settings.adminName);
  const [bankInfo, setBankInfo] = useState(settings.bankInfo);
  const [storeAddress, setStoreAddress] = useState(settings.storeAddress);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      ...settings,
      storeName,
      tagline,
      whatsappNumber,
      adminName,
      bankInfo,
      storeAddress,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-2xl animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-indigo-400" /> Pengaturan Identitas Toko
        </h1>
        <p className="text-sm text-slate-400">Atur nama toko, nomor WhatsApp pesanan, dan informasi rekening pembayaran.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
        {saved && (
          <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            Pengaturan toko berhasil disimpan!
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Nama Toko Online</label>
          <input
            type="text"
            required
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Tagline Toko</label>
          <input
            type="text"
            required
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Nomor WhatsApp Admin (untuk Order)</label>
            <input
              type="text"
              required
              value={whatsappNumber}
              onChange={(e) => setWhatsappNumber(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
            <span className="text-[10px] text-slate-500 mt-1 block">Gunakan format internasional tanpa +, cth: 628123456789</span>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Nama Admin / Reseller</label>
            <input
              type="text"
              required
              value={adminName}
              onChange={(e) => setAdminName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Informasi Rekening / Pembayaran</label>
          <input
            type="text"
            required
            value={bankInfo}
            onChange={(e) => setBankInfo(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Alamat Toko / Gudang</label>
          <textarea
            rows={2}
            value={storeAddress}
            onChange={(e) => setStoreAddress(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" /> Simpan Pengaturan Toko
        </button>
      </form>
    </div>
  );
};
