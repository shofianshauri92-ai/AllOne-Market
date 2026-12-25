import React, { useState } from 'react';
import { Video, Sparkles, Wand2, Copy, Check, Play, Upload, X, FileVideo, Image as ImageIcon } from 'lucide-react';
import { Product } from '../types';

interface AdminAIVideoProps {
  products: Product[];
}

export const AdminAIVideo: React.FC<AdminAIVideoProps> = ({ products }) => {
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [duration, setDuration] = useState('30 Detik');
  const [loading, setLoading] = useState(false);
  const [videoScript, setVideoScript] = useState<string | null>(null);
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
    setVideoScript(null);
    try {
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'video_script',
          product: selectedProduct,
          prompt: `Buatkan skrip video Reels/TikTok durasi ${duration} berdasarkan foto/video produk yang diunggah untuk ${selectedProduct?.name}`,
          mediaData: mediaFile?.data,
          mediaMimeType: mediaFile?.mimeType
        })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      setVideoScript(data.result);
    } catch (err: any) {
      alert('Gagal membuat skrip video AI: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (videoScript) {
      navigator.clipboard.writeText(videoScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Video className="w-6 h-6 text-pink-400" /> AI Video & Reels Studio (Upload Foto & Video)
        </h1>
        <p className="text-sm text-slate-400">Unggah foto atau klip video produk, lihat pratinjau, dan biarkan AI menyusun skrip Reels/TikTok.</p>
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

          {/* File Upload Box */}
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Unggah Foto / Video Bahan Video (Opsional)</label>
            {mediaFile ? (
              <div className="relative bg-slate-950 p-4 rounded-xl border border-pink-500/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {mediaFile.type === 'video' ? <FileVideo className="w-8 h-8 text-pink-400" /> : <ImageIcon className="w-8 h-8 text-pink-400" />}
                  <div>
                    <span className="text-xs font-bold text-white block truncate max-w-[200px]">{mediaFile.name}</span>
                    <span className="text-[10px] text-pink-400">Siap dianalisis AI Video</span>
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
              <label className="border-2 border-dashed border-slate-800 hover:border-pink-500/50 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer bg-slate-950 transition-all group">
                <Upload className="w-8 h-8 text-slate-500 group-hover:text-pink-400 mb-2 transition-colors" />
                <span className="text-xs font-semibold text-slate-300">Klik untuk upload foto / video</span>
                <span className="text-[10px] text-slate-500 mt-1">PNG, JPG, MP4 (Maks 10MB)</span>
                <input type="file" accept="image/*,video/*" onChange={handleFileUpload} className="hidden" />
              </label>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-2">Durasi Video</label>
            <div className="grid grid-cols-3 gap-3">
              {['15 Detik', '30 Detik', '45 Detik'].map(d => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all ${duration === d ? 'bg-pink-600/20 border-pink-500 text-pink-400' : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3 bg-pink-600 hover:bg-pink-500 disabled:bg-pink-900 text-white font-semibold text-xs rounded-xl shadow-lg shadow-pink-600/30 transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'AI Sedang Menyusun Skrip Video...' : <><Wand2 className="w-4 h-4" /> Buat Skrip & Storyboard AI</>}
          </button>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base">Pratinjau & Skrip Video AI</h3>
              {videoScript && (
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs flex items-center gap-1.5"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Tersalin' : 'Salin Skrip'}
                </button>
              )}
            </div>

            {/* Media Preview Box */}
            {mediaFile && (
              <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
                {mediaFile.type === 'video' ? (
                  <video src={mediaFile.previewUrl} controls className="w-full h-full object-contain" />
                ) : (
                  <img src={mediaFile.previewUrl} alt="Video Media" className="w-full h-full object-cover" />
                )}
              </div>
            )}

            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 min-h-[220px] overflow-y-auto">
              {videoScript ? (
                <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-line space-y-2">
                  {videoScript}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 text-slate-500 space-y-2">
                  <Play className="w-10 h-10 opacity-40" />
                  <p className="text-xs">Klik generate untuk menampilkan skrip video Reels & TikTok.</p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
