import React, { useState } from 'react';
import { Sparkles, Layout, Wand2, Copy, Check, Upload, X, FileVideo, Image as ImageIcon, Smartphone, Download, Monitor, Instagram } from 'lucide-react';
import { Product } from '../types';

interface AdminAIPosterProps {
  products: Product[];
}

export const AdminAIPoster: React.FC<AdminAIPosterProps> = ({ products }) => {
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [posterType, setPosterType] = useState('Flash Sale Diskon 50%');
  const [platformFormat, setPlatformFormat] = useState<'whatsapp' | 'instagram' | 'facebook'>('whatsapp');
  const [loading, setLoading] = useState(false);
  const [posterCopy, setPosterCopy] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Uploaded media state
  const [mediaFile, setMediaFile] = useState<{ data: string; mimeType: string; name: string; type: 'image' | 'video'; previewUrl: string } | null>(null);

  const selectedProduct = products.find(p => p.id === selectedProductId) || products[0];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = (reader.result as string).split(',')[1];
      const mimeType = file.type;
      const isVideo = mimeType.startsWith('video');
      setMediaFile({
        data: base64String,
        mimeType,
        name: file.name,
        type: isVideo ? 'video' : 'image',
        previewUrl
      });
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    setLoading(true);
    setPosterCopy(null);
    try {
      const formatName = platformFormat === 'whatsapp' ? 'WhatsApp Status (9:16)' : platformFormat === 'instagram' ? 'Instagram Feed/Story (1:1 / 4:5)' : 'Facebook Feed (16:9)';
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'poster_copy',
          product: selectedProduct,
          prompt: `Buatkan teks layout poster digital ${posterType} khusus untuk ukuran ${formatName} berdasarkan media yang diunggah untuk produk ${selectedProduct?.name} seharga Rp ${selectedProduct?.price?.toLocaleString('id-ID')}`,
          mediaData: mediaFile?.data,
          mediaMimeType: mediaFile?.mimeType
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setPosterCopy(data.result);
    } catch (err: any) {
      alert('Gagal membuat poster AI: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (posterCopy) {
      navigator.clipboard.writeText(posterCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadPackage = () => {
    const content = `--- POSTER DIGITAL ALLINONE MARKET (${platformFormat.toUpperCase()}) ---
Jenis Poster: ${posterType}
Produk: ${selectedProduct?.name}
Harga: Rp ${selectedProduct?.price?.toLocaleString('id-ID')}

KONSEP & TEKS POSTER AI:
${posterCopy || selectedProduct?.description}

---
Disimpan dari AllinOne Market - Reseller & AI Marketing Studio
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Poster_${platformFormat}_${selectedProduct?.name.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Determine aspect ratio class based on platform
  const getAspectRatioClass = () => {
    switch (platformFormat) {
      case 'whatsapp': return 'aspect-[9/16] max-w-xs'; // 9:16 vertical
      case 'instagram': return 'aspect-square max-w-sm'; // 1:1 square
      case 'facebook': return 'aspect-video max-w-md'; // 16:9 landscape
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Layout className="w-6 h-6 text-violet-400" /> AI Poster Digital Designer (3 Resolusi: WhatsApp, Instagram, Facebook)
        </h1>
        <p className="text-sm text-slate-400">Pilih platform tujuan untuk menyesuaikan ukuran frame resolusi secara otomatis.</p>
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

          {/* Platform / Resolution Switcher */}
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Pilih Resolusi Platform</label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setPlatformFormat('whatsapp')}
                className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${platformFormat === 'whatsapp' ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
              >
                <Smartphone className="w-4 h-4 text-emerald-400" /> WhatsApp (9:16)
              </button>
              <button
                onClick={() => setPlatformFormat('instagram')}
                className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${platformFormat === 'instagram' ? 'bg-pink-600/20 border-pink-500 text-pink-400' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
              >
                <Instagram className="w-4 h-4 text-pink-400" /> Instagram (1:1)
              </button>
              <button
                onClick={() => setPlatformFormat('facebook')}
                className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition-all ${platformFormat === 'facebook' ? 'bg-blue-600/20 border-blue-500 text-blue-400' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
              >
                <Monitor className="w-4 h-4 text-blue-400" /> Facebook (16:9)
              </button>
            </div>
          </div>

          {/* File Upload Box */}
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Unggah Foto / Video Referensi Poster (Opsional)</label>
            {mediaFile ? (
              <div className="relative bg-slate-950 p-4 rounded-xl border border-violet-500/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {mediaFile.type === 'video' ? <FileVideo className="w-8 h-8 text-pink-400" /> : <ImageIcon className="w-8 h-8 text-violet-400" />}
                  <div>
                    <span className="text-xs font-bold text-white block truncate max-w-[200px]">{mediaFile.name}</span>
                    <span className="text-[10px] text-violet-400">Siap dianalisis AI Poster</span>
                  </div>
                </div>
                <button
                  onClick={() => setMediaFile(null)}
                  className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="border-2 border-dashed border-slate-800 hover:border-violet-500/50 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer bg-slate-950 transition-all group">
                <Upload className="w-8 h-8 text-slate-500 group-hover:text-violet-400 mb-2 transition-colors" />
                <span className="text-xs font-semibold text-slate-300">Klik untuk upload foto / video</span>
                <span className="text-[10px] text-slate-500 mt-1">PNG, JPG, MP4 (Maks 10MB)</span>
                <input type="file" accept="image/*,video/*" onChange={handleFileUpload} className="hidden" />
              </label>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Jenis Poster / Banner</label>
            <div className="grid grid-cols-2 gap-3">
              {['Flash Sale Diskon 50%', 'Banner Katalog Utama', 'Promo Spesial Jumat Berkah', 'Launching Produk Baru'].map(t => (
                <button
                  key={t}
                  onClick={() => setPosterType(t)}
                  className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all ${posterType === t ? 'bg-violet-600/20 border-violet-500 text-violet-400' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3 bg-violet-600 hover:bg-violet-500 disabled:bg-violet-900 text-white font-semibold text-xs rounded-xl shadow-lg shadow-violet-600/30 transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'AI Sedang Merancang Poster...' : <><Wand2 className="w-4 h-4" /> Buat Teks & Layout Poster ({platformFormat.toUpperCase()})</>}
          </button>
        </div>

        {/* Dynamic Resolution Poster Preview Frame */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400 text-xs font-bold uppercase">
                  {platformFormat}
                </span>
                <h3 className="font-bold text-white text-base">Pratinjau Resolusi Frame</h3>
              </div>
              {posterCopy && (
                <div className="flex gap-2">
                  <button
                    onClick={handleCopy}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs flex items-center gap-1.5"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Tersalin' : 'Salin'}
                  </button>
                  <button
                    onClick={handleDownloadPackage}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow"
                  >
                    <Download className="w-3.5 h-3.5" /> Unduh
                  </button>
                </div>
              )}
            </div>

            {/* Dynamic Aspect Ratio Frame */}
            <div className={`mx-auto ${getAspectRatioClass()} rounded-2xl overflow-hidden bg-slate-950 border-4 border-slate-800 shadow-2xl relative flex flex-col justify-between p-4 transition-all duration-300`}>
              <div className="absolute inset-0 bg-gradient-to-b from-violet-950/30 via-slate-950/80 to-slate-950 z-0"></div>

              {/* Media Container */}
              <div className="relative z-10 w-full h-1/2 rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
                {mediaFile ? (
                  mediaFile.type === 'video' ? (
                    <video src={mediaFile.previewUrl} controls className="w-full h-full object-cover" />
                  ) : (
                    <img src={mediaFile.previewUrl} alt="Poster Media" className="w-full h-full object-cover" />
                  )
                ) : (
                  <img src={selectedProduct?.imageUrl} alt={selectedProduct?.name} className="w-full h-full object-cover" />
                )}
              </div>

              {/* Poster Copy Content */}
              <div className="relative z-10 space-y-1.5 mt-2 text-center">
                <span className="px-2.5 py-0.5 rounded-full bg-violet-500/20 text-violet-400 text-[10px] font-bold uppercase tracking-wider">
                  {posterType} • {platformFormat.toUpperCase()}
                </span>
                <h4 className="text-xs font-extrabold text-white line-clamp-1">{selectedProduct?.name}</h4>
                <div className="text-sm font-black text-indigo-400 tabular-nums">
                  Rp {selectedProduct?.price.toLocaleString('id-ID')}
                </div>
                {posterCopy ? (
                  <div className="text-[10px] text-slate-300 leading-relaxed bg-slate-900/90 p-2 rounded-xl border border-slate-800 text-left max-h-[90px] overflow-y-auto">
                    {posterCopy}
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-500">Klik buat poster untuk hasil AI.</p>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
