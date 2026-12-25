import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  // API Gemini endpoint
  app.post('/api/gemini/generate', async (req, res) => {
    try {
      const { type, prompt, product, mediaData, mediaMimeType } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ 
          error: 'API key not configured', 
          message: 'GEMINI_API_KEY is missing. Please check your Settings > Secrets panel.' 
        });
      }

      let systemInstruction = "Anda adalah AI Marketing Expert dan Copywriter profesional untuk AllinOne Market, platform reseller online di Indonesia. Buat hasil dalam bahasa Indonesia yang menarik, profesional, persuasif, dan siap pakai untuk jualan online.";
      let fullPrompt = prompt;

      if (type === 'caption') {
        systemInstruction = "Anda adalah Copywriter profesional Instagram, TikTok & WhatsApp. Buat caption jualan yang menghipnotis, lengkap dengan hook, benefit, call to action ke WhatsApp, dan 10-15 hashtag relevan dalam bahasa Indonesia.";
        fullPrompt = `Buatkan caption promosi produk berikut berdasarkan analisis visual foto/video yang diunggah:\nNama Produk: ${product?.name}\nKategori: ${product?.category}\nHarga: Rp ${product?.price?.toLocaleString('id-ID')}\nDeskripsi: ${product?.description}\nKeunggulan: ${product?.features || 'Kualitas premium, harga terjangkau, garansi kepuasan'}`;
      } else if (type === 'video_script') {
        systemInstruction = "Anda adalah sutradara video TikTok & Reels profesional. Buat skrip video vertikal 30-45 detik berdasarkan visual produk yang diunggah, terdiri dari Hook (0-3s), Problem/Solution (3-15s), Product Showcase (15-30s), dan CTA WhatsApp (30-45s) beserta saran musik dan visual.";
        fullPrompt = `Buatkan skrip video Reels/TikTok untuk produk berdasarkan video/foto yang diunggah:\nNama Produk: ${product?.name}\nKategori: ${product?.category}\nHarga: Rp ${product?.price?.toLocaleString('id-ID')}\nDeskripsi: ${product?.description}`;
      } else if (type === 'poster_copy') {
        systemInstruction = "Anda adalah desainer grafis dan art director promosi digital. Berikan konsep layout poster flash sale/diskon, teks heading utama, sub-teks, dan skema warna untuk produk reseller berdasarkan foto/video yang diunggah.";
        fullPrompt = `Buatkan ide desain poster promosi/flash sale berdasarkan media yang diunggah untuk produk:\nNama Produk: ${product?.name}\nHarga Jual: Rp ${product?.price?.toLocaleString('id-ID')}\nKeunggulan: ${product?.description}`;
      } else if (type === 'content_calendar') {
        systemInstruction = "Anda adalah Social Media Strategist. Buat jadwal konten promosi mingguan (7 hari) untuk toko reseller dengan variasi format (Reels, Story, Feed Carousel, Broadcast WA).";
        fullPrompt = `Buatkan kalender konten promosi 7 hari untuk toko reseller AllinOne Market dengan produk utama: ${product?.name || 'Aneka Fashion, Hijab & Produk Terlaris'}.`;
      }

      let inputPayload: any = fullPrompt;
      if (mediaData && mediaMimeType) {
        const isVideo = mediaMimeType.startsWith('video');
        inputPayload = [
          {
            type: isVideo ? 'video' : 'image',
            mime_type: mediaMimeType,
            data: mediaData,
          },
          {
            type: 'text',
            text: fullPrompt,
          },
        ];
      }

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: inputPayload,
        system_instruction: systemInstruction,
        store: false,
        generation_config: {
          thinking_level: 'low'
        }
      });

      res.json({ result: interaction.output_text || 'Tidak ada respons dari AI.' });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: error.message || 'Gagal memproses permintaan AI' });
    }
  });

  // Vite middleware for frontend development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT || 3000);
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
