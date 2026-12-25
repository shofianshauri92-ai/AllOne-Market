export type Category = 
  | 'Fashion' 
  | 'Hijab' 
  | 'Makanan' 
  | 'Minuman' 
  | 'Aksesoris' 
  | 'Perlengkapan Rumah' 
  | 'Produk Digital';

export interface Product {
  id: string;
  name: string;
  category: Category;
  capitalPrice: number;
  price: number;
  stock: number;
  supplierId: string;
  supplierName: string;
  description: string;
  features: string;
  imageUrl: string;
  salesCount: number;
  createdAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  phone: string;
  platform: 'WhatsApp' | 'Shopee' | 'Tokopedia' | 'Telegram' | 'Lainnya';
  productTypes: string;
  notes: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  items: OrderItem[];
  totalAmount: number;
  totalProfit: number;
  status: 'Masuk' | 'Diproses' | 'Dikirim' | 'Selesai' | 'Dibatalkan';
  paymentMethod: string;
  notes: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  address: string;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  whatsappNumber: string;
  adminName: string;
  bankInfo: string;
  storeAddress: string;
  freeShippingThreshold: number;
  themeColor: string;
}

export interface ContentPlan {
  id: string;
  day: string;
  title: string;
  format: 'Reels / TikTok' | 'Story IG' | 'Feed Carousel' | 'Broadcast WA';
  productId: string;
  productName: string;
  status: 'Draft' | 'Disetujui' | 'Dipublikasi';
  caption: string;
}
