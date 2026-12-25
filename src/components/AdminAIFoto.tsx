import React, { useState } from 'react';
import { Sparkles, Camera, Wand2, Check, Upload, X, FileVideo, Image as ImageIcon, Smartphone, Download, Monitor, Instagram } from 'lucide-react';
import { Product } from '../types';

interface AdminAIFotoProps {
  products: Product[];
}

export const AdminAIFoto: React.FC<AdminAIFotoProps> = ({ products }) => {
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [styleOption, setStyleOption] = useState('Minimalist Travertine Studio');
  const [platformFormat, setPlatformFormat] = useState<'whatsapp' | 'instagram' | 'facebook'>('whatsapp');
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);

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
    setAiResult(null);
    try {
      const formatName = platformFormat === 'whatsapp' ? 'WhatsApp Status (9:16)' : platformFormat === 'instagram' ? 'Instagram Feed/Story (1:1)' : 'Facebook Feed (16:9)';
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'caption',
          product: selectedProduct,
          prompt: `Analisis foto/video yang diunggah untuk produk ${selectedProduct?.name}. Buatkan konsep visual prompt foto studio profesional dengan gaya '${styleOption}' khusus untuk ukuran ${formatName}.`,
          mediaData: mediaFile?.data,
          mediaMimeType: mediaFile?.mimeType
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setAiResult(data.result);
    } catch (err: any) {
      alert('Gagal menghasilkan AI Photo Studio: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReport = () => {
    const content = `--- AI PRODUCT PHOTO STUDIO REPORT (${platformFormat.toUpperCase()}) ---
Produk: ${selectedProduct?.name}
Gaya Studio: ${styleOption}
Harga: Rp ${selectedProduct?.price?.toLocaleString('id-ID')}

PROMPT & ARAHAN STUDIO AI:
${aiResult || selectedProduct?.description}

---
Disimpan dari AllinOne Market - Reseller & AI Marketing Studio
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Studio_Foto_${platformFormat}_${selectedProduct?.name.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getAspectRatioClass = () => {
    switch (platformFormat) {
      case 'whatsapp': return 'aspect-[9/16] max-w-xs';
      case 'instagram': return 'aspect-square max-w-sm';
      case 'facebook': return 'aspect-video max-w-md';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Camera className="w-6 h-6 text-indigo-400" /> AI Product Photo Studio (3 Resolusi: WhatsApp, Instagram, Facebook)
        </h1>
        <p className="text-sm text-slate-400">Pilih platform untuk menyesuaikan ukuran resolusi frame foto produk secara instan.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-6">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Pilih Produk Referensi</label>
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
            <label className="block text-xs font-medium text-slate-400 mb-2">Unggah Foto / Video Produk (Opsional)</label>
            {mediaFile ? (
              <div className="relative bg-slate-950 p-4 rounded-xl border border-indigo-500/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {mediaFile.type === 'video' ? <FileVideo className="w-8 h-8 text-pink-400" /> : <ImageIcon className="w-8 h-8 text-indigo-400" />}
                  <div>
                    <span className="text-xs font-bold text-white block truncate max-w-[200px]">{mediaFile.name}</span>
                    <span className="text-[10px] text-indigo-400">Siap dianalisis AI</span>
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
              <label className="border-2 border-dashed border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer bg-slate-950 transition-all group">
                <Upload className="w-8 h-8 text-slate-500 group-hover:text-indigo-400 mb-2 transition-colors" />
                <span className="text-xs font-semibold text-slate-300">Klik untuk upload foto / video</span>
                <span className="text-[10px] text-slate-500 mt-1">PNG, JPG, MP4 (Maks 10MB)</span>
                <input type="file" accept="image/*,video/*" onChange={handleFileUpload} className="hidden" />
              </label>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Gaya Studio & Background AI</label>
            <div className="grid grid-cols-2 gap-3">
              {['Minimalist Travertine Studio', 'Luxury Marble Pedestal', 'Urban Streetwear Concrete', 'Nature Sunlight Botanic'].map(style => (
                <button
                  key={style}
                  onClick={() => setStyleOption(style)}
                  className={`p-3 rounded-xl border text-xs font-semibold text-left transition-all ${styleOption === style ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-900 text-white font-semibold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
            >
              {loading ? 'AI Sedang Menganalisis Studio...' : <><Wand2 className="w-4 h-4" /> Proses Studio AI ({platformFormat.toUpperCase()})</>}
            </button>
          </div>
        </div>

        {/* Dynamic Aspect Ratio Frame */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400 text-xs font-bold uppercase">
                  {platformFormat}
                </span>
                <h3 className="font-bold text-white text-base">Pratinjau Foto Studio</h3>
              </div>
              {aiResult && (
                <button
                  onClick={handleDownloadReport}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow"
                >
                  <Download className="w-3.5 h-3.5" /> Unduh Laporan
                </button>
              )}
            </div>

            {/* Dynamic Aspect Ratio Preview Box */}
            <div className={`mx-auto ${getAspectRatioClass()} rounded-2xl overflow-hidden bg-slate-950 border-4 border-slate-800 shadow-2xl relative flex flex-col justify-between p-4 transition-all duration-300`}>
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/30 via-slate-950/80 to-slate-950 z-0"></div>

              <div className="relative z-10 w-full h-1/2 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center">
                {mediaFile ? (
                  mediaFile.type === 'video' ? (
                    <video src={mediaFile.previewUrl} controls className="w-full h-full object-cover" />
                  ) : (
                    <img src={mediaFile.previewUrl} alt="Uploaded Preview" className="w-full h-full object-cover" />
                  )
                ) : (
                  <img src={selectedProduct?.imageUrl} alt={selectedProduct?.name} className="w-full h-full object-cover" />
                )}
              </div>

              <div className="relative z-10 space-y-1 text-center mt-2">
                <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">
                  Gaya: {styleOption} • {platformFormat.toUpperCase()}
                </span>
                <h4 className="text-xs font-extrabold text-white">{selectedProduct?.name}</h4>
                <div className="text-xs font-bold text-indigo-300">
                  Rp {selectedProduct?.price.toLocaleString('id-ID')}
                </div>
              </div>
            </div>

            {aiResult && (
              <div className="bg-slate-950 p-4 rounded-xl border border-indigo-500/30 space-y-2 animate-in fade-in max-h-[120px] overflow-y-auto">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-400">
                  <Sparkles className="w-3.5 h-3.5" /> Hasil Analisis AI Studio
                </div>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {aiResult}
                </p>
              </div>
            )}
          </div>

          {aiResult && (
            <button
              onClick={() => alert('Konsep foto studio AI berhasil disimpan!')}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" /> Gunakan untuk Kampanye Iklan
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
