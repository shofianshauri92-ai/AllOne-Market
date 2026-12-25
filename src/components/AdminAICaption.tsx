import React, { useState } from 'react';
import { Sparkles, Wand2, Copy, Check, MessageSquare } from 'lucide-react';
import { Product } from '../types';

interface AdminAICaptionProps {
  products: Product[];
}

export const AdminAICaption: React.FC<AdminAICaptionProps> = ({ products }) => {
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [tone, setTone] = useState('Persuasif & Menghipnotis');
  const [loading, setLoading] = useState(false);
  const [captionResult, setCaptionResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedProduct = products.find(p => p.id === selectedProductId) || products[0];

  const handleGenerate = async () => {
    setLoading(true);
    setCaptionResult(null);
    try {
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'caption',
          product: selectedProduct,
          prompt: `Buatkan caption jualan gaya ${tone} untuk produk ${selectedProduct?.name}`
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setCaptionResult(data.result);
    } catch (err: any) {
      alert('Gagal membuat caption AI: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (captionResult) {
      navigator.clipboard.writeText(captionResult);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-emerald-400" /> AI Caption & Hashtag Generator
        </h1>
        <p className="text-sm text-slate-400">Buat caption promosi Instagram, TikTok, dan WhatsApp yang terbukti mendatangkan orderan.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Pilih Produk</label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
            >
              {products.map(p => <option key={p.id} value={p.id}>{p.name} - Rp {p.price.toLocaleString('id-ID')}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Gaya Bahasa (Tone)</label>
            <div className="grid grid-cols-2 gap-3">
              {['Persuasif & Menghipnotis', 'Santai & Kekinian', 'FOMO / Terbatas', 'Edukasi & Manfaat'].map(t => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all ${tone === t ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-900 text-white font-semibold text-xs rounded-xl shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'AI Sedang Meracik Caption...' : <><Wand2 className="w-4 h-4" /> Generate Caption & Hashtag AI</>}
          </button>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base">Hasil Caption AI</h3>
              {captionResult && (
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Tersalin' : 'Salin Caption'}
                </button>
              )}
            </div>

            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 min-h-[300px] overflow-y-auto">
              {captionResult ? (
                <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {captionResult}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 text-slate-500 space-y-2">
                  <Sparkles className="w-10 h-10 opacity-40" />
                  <p className="text-xs">Klik generate untuk membuat caption jualan siap copy-paste.</p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
