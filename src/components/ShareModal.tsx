import React, { useState } from 'react';
import { Share2, X, Copy, Check, Smartphone, ExternalLink, Download, Monitor, Laptop } from 'lucide-react';
import { StoreSettings } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: StoreSettings;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, settings }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'share' | 'install'>('share');
  const currentUrl = window.location.href;

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappShareText = encodeURIComponent(`Halo! Kunjungi katalog online dan belanja produk pilihan di ${settings.storeName}: ${currentUrl} - Praktis, aman, dan langsung order via WhatsApp!`);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-950 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Bagikan & Unduh Aplikasi</h2>
            <p className="text-xs text-slate-400">Bagikan link toko atau instal aplikasi ke HP & Laptop Anda.</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('share')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${activeTab === 'share' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            Bagikan Link Toko
          </button>
          <button
            onClick={() => setActiveTab('install')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${activeTab === 'install' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            Unduh / Instal Aplikasi
          </button>
        </div>

        {activeTab === 'share' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Link Katalog Toko Anda</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  readOnly
                  value={currentUrl}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-indigo-300 font-mono focus:outline-none"
                />
                <button
                  onClick={handleCopy}
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 shrink-0 transition-all"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Tersalin' : 'Salin'}
                </button>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Smartphone className="w-4 h-4 text-emerald-400" /> Sebarkan ke Media Sosial & WhatsApp
              </div>
              <p className="text-xs text-slate-400">
                Bagikan langsung ke grup WhatsApp, Status WA, Instagram Story, atau TikTok bio Anda.
              </p>
              <a
                href={`https://wa.me/?text=${whatsappShareText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 transition-all block text-center"
              >
                Bagikan ke WhatsApp Sekarang <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Smartphone className="w-4 h-4 text-indigo-400" /> Instal di HP Android / iPhone (PWA)
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Buka halaman web ini melalui browser Chrome (Android) atau Safari (iPhone), lalu ketuk menu titik tiga di pojok kanan atas browser dan pilih <strong className="text-indigo-400">"Tambahkan ke Layar Utama" (Add to Home Screen)</strong> atau <strong className="text-indigo-400">"Instal Aplikasi"</strong>.
              </p>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Laptop className="w-4 h-4 text-emerald-400" /> Instal di Laptop / Komputer (Chrome / Edge)
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Buka website ini di Google Chrome atau Microsoft Edge di laptop Anda. Klik ikon <strong className="text-emerald-400">Instal (ikon komputer dengan panah down)</strong> di sebelah kanan address bar browser, atau klik menu titik tiga dan pilih <strong className="text-emerald-400">"Instal AllinOne Market"</strong>.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
