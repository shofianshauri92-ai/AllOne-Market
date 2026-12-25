import { Product, Supplier, Order, Customer, StoreSettings, ContentPlan } from '../types';

export const initialSettings: StoreSettings = {
  storeName: 'AllinOne Market',
  tagline: 'Pusat Belanja & Toko Reseller Terpercaya dengan AI Marketing Otomatis',
  whatsappNumber: '6281234567890',
  adminName: 'Admin Reseller Pro',
  bankInfo: 'BCA 1234567890 a.n. AllinOne Market',
  storeAddress: 'Jl. Sudirman No. 88, Jakarta Pusat',
  freeShippingThreshold: 150000,
  themeColor: 'indigo',
};

export const initialSuppliers: Supplier[] = [
  {
    id: 'sup-1',
    name: 'Grosir Fashion Tanah Abang',
    phone: '6281122334455',
    platform: 'WhatsApp',
    productTypes: 'Fashion, Hijab, Aksesoris',
    notes: 'Supplier tangan pertama, pengiriman cepat setiap hari senin-sabtu.'
  },
  {
    id: 'sup-2',
    name: 'Distributor Kuliner Nusantara',
    phone: '6285566778899',
    platform: 'WhatsApp',
    productTypes: 'Makanan, Minuman',
    notes: 'Makanan kering & snack tahan lama, harga grosir spesial reseller.'
  },
  {
    id: 'sup-3',
    name: 'Pusat Rumah Pintar & Digital',
    phone: '6289988776655',
    platform: 'Shopee',
    productTypes: 'Perlengkapan Rumah, Produk Digital',
    notes: 'Alat rumah tangga unik & e-book panduan bisnis.'
  }
];

export const initialProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Gamis Syar’i Ceruty Premium',
    category: 'Hijab',
    capitalPrice: 120000,
    price: 185000,
    stock: 45,
    supplierId: 'sup-1',
    supplierName: 'Grosir Fashion Tanah Abang',
    description: 'Gamis syar’i bahan ceruty babydoll full furing, lembut, tidak panas, elegan untuk acara formal maupun harian.',
    features: 'Full furing, busui friendly, wudhu friendly, ukuran All Size L to XL.',
    imageUrl: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&w=800&q=80',
    salesCount: 18,
    createdAt: '2026-03-01'
  },
  {
    id: 'prod-2',
    name: 'Hoodie Oversize Streetwear Unisex',
    category: 'Fashion',
    capitalPrice: 95000,
    price: 155000,
    stock: 30,
    supplierId: 'sup-1',
    supplierName: 'Grosir Fashion Tanah Abang',
    description: 'Hoodie fleece cotton tebal, nyaman dipakai santai, sablon DTF anti luntur, gaya Korean style.',
    features: 'Cotton fleece tebal 280gsm, sablon premium, kantong kangguru depan.',
    imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
    salesCount: 24,
    createdAt: '2026-03-02'
  },
  {
    id: 'prod-3',
    name: 'Keripik Singkong Pedas Daun Jeruk Sultan',
    category: 'Makanan',
    capitalPrice: 12000,
    price: 25000,
    stock: 120,
    supplierId: 'sup-2',
    supplierName: 'Distributor Kuliner Nusantara',
    description: 'Keripik singkong renyah dengan bumbu rempah melimpah dan aroma daun jeruk purut segar yang menggugah selera.',
    features: 'Renyah kriuk, bumbu meresap, level pedas gurih nagih, kemasan standing pouch ziplock.',
    imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281298?auto=format&fit=crop&w=800&q=80',
    salesCount: 56,
    createdAt: '2026-03-03'
  },
  {
    id: 'prod-4',
    name: 'Bubuk Minuman Serbaguna Varian Taro',
    category: 'Minuman',
    capitalPrice: 35000,
    price: 65000,
    stock: 50,
    supplierId: 'sup-2',
    supplierName: 'Distributor Kuliner Nusantara',
    description: 'Bubuk minuman rasa taro premium siap seduh untuk cafe atau jualan es boba kekinian.',
    features: 'Tanpa pemanis buatan, rasa creamy mantap, 1 kg bisa untuk 30 cup.',
    imageUrl: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=800&q=80',
    salesCount: 15,
    createdAt: '2026-03-04'
  },
  {
    id: 'prod-5',
    name: 'Smart Watch T500+ Ultra Series',
    category: 'Aksesoris',
    capitalPrice: 85000,
    price: 149000,
    stock: 20,
    supplierId: 'sup-3',
    supplierName: 'Pusat Rumah Pintar & Digital',
    description: 'Jam tangan pintar dengan fitur pemantau kesehatan, notifikasi pesan, dan panggilan bluetooth.',
    features: 'Layar HD IPS, waterproof IP67, baterai tahan 3 hari, tali bisa dilepas.',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    salesCount: 12,
    createdAt: '2026-03-05'
  },
  {
    id: 'prod-6',
    name: 'Blender Portable USB Mini Elektrik',
    category: 'Perlengkapan Rumah',
    capitalPrice: 45000,
    price: 89000,
    stock: 35,
    supplierId: 'sup-3',
    supplierName: 'Pusat Rumah Pintar & Digital',
    description: 'Blender jus buah portable ukuran 400ml dengan baterai rechargeable USB, praktis dibawa saat traveling.',
    features: '6 mata pisau stainless steel, baterai 2000mAh, food grade material.',
    imageUrl: 'https://images.unsplash.com/photo-1570222094114-d074f3d76e48?auto=format&fit=crop&w=800&q=80',
    salesCount: 22,
    createdAt: '2026-03-06'
  },
  {
    id: 'prod-7',
    name: 'E-Book Masterclass Bisnis Reseller 2026',
    category: 'Produk Digital',
    capitalPrice: 0,
    price: 99000,
    stock: 999,
    supplierId: 'sup-3',
    supplierName: 'Pusat Rumah Pintar & Digital',
    description: 'Panduan lengkap rahasia sukses jualan online, teknik closing WhatsApp, dan cara pakai AI untuk marketing tanpa modal besar.',
    features: 'Format PDF 150+ halaman, bonus template poster & ratusan script chat sales.',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    salesCount: 45,
    createdAt: '2026-03-07'
  }
];

export const initialOrders: Order[] = [
  {
    id: 'ORD-1001',
    customerName: 'Siti Rahmawati',
    customerPhone: '6281298765432',
    customerAddress: 'Jl. Merdeka No. 45, Bandung',
    items: [
      { productId: 'prod-1', productName: 'Gamis Syar’i Ceruty Premium', price: 185000, quantity: 1, imageUrl: 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&w=800&q=80' }
    ],
    totalAmount: 185000,
    totalProfit: 65000,
    status: 'Selesai',
    paymentMethod: 'Transfer BCA',
    notes: 'Kirim warna maroon ukuran L',
    createdAt: '2026-03-20 14:30'
  },
  {
    id: 'ORD-1002',
    customerName: 'Budi Santoso',
    customerPhone: '6281355443322',
    customerAddress: 'Perum Griya Indah Blok C2, Surabaya',
    items: [
      { productId: 'prod-3', productName: 'Keripik Singkong Pedas Daun Jeruk Sultan', price: 25000, quantity: 3, imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281298?auto=format&fit=crop&w=800&q=80' },
      { productId: 'prod-2', productName: 'Hoodie Oversize Streetwear Unisex', price: 155000, quantity: 1, imageUrl: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80' }
    ],
    totalAmount: 230000,
    totalProfit: 99000,
    status: 'Dikirim',
    paymentMethod: 'COD',
    notes: 'Titik pos satpam',
    createdAt: '2026-03-22 09:15'
  }
];

export const initialCustomers: Customer[] = [
  {
    id: 'cust-1',
    name: 'Siti Rahmawati',
    phone: '6281298765432',
    totalOrders: 3,
    totalSpent: 485000,
    lastOrderDate: '2026-03-20',
    address: 'Jl. Merdeka No. 45, Bandung'
  },
  {
    id: 'cust-2',
    name: 'Budi Santoso',
    phone: '6281355443322',
    totalOrders: 2,
    totalSpent: 310000,
    lastOrderDate: '2026-03-22',
    address: 'Perum Griya Indah Blok C2, Surabaya'
  }
];

export const initialContentPlans: ContentPlan[] = [
  {
    id: 'plan-1',
    day: 'Senin',
    title: 'Teaser Gamis Syar’i Elegan',
    format: 'Reels / TikTok',
    productId: 'prod-1',
    productName: 'Gamis Syar’i Ceruty Premium',
    status: 'Disetujui',
    caption: 'Tampil anggun dan syar’i setiap hari dengan Gamis Ceruty Premium! ✨ Bahan lembut, adem, dan busui friendly. Yuk order sekarang sebelum kehabisan!'
  },
  {
    id: 'plan-2',
    day: 'Selasa',
    title: 'Review Keripik Pedas Nagih',
    format: 'Story IG',
    productId: 'prod-3',
    productName: 'Keripik Singkong Pedas Daun Jeruk Sultan',
    status: 'Draft',
    caption: 'Kriuknya bikin gak bisa berhenti ngemil! 🤤 Keripik singkong daun jeruk sultan paling pas nemenin kerja atau santai.'
  },
  {
    id: 'plan-3',
    day: 'Rabu',
    title: 'Flash Sale Hoodie Streetwear',
    format: 'Broadcast WA',
    productId: 'prod-2',
    productName: 'Hoodie Oversize Streetwear Unisex',
    status: 'Dipublikasi',
    caption: '🔥 KHUSUS HARI INI! Hoodie oversize keren cuma Rp 155.000. Stok terbatas, langsung WA min untuk amankan size kamu!'
  }
];
