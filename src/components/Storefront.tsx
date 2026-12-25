import React, { useState } from 'react';
import { Search, ShoppingBag, MessageCircle, ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Filter, X, Plus, Minus, Trash2 } from 'lucide-react';
import { Product, Category, StoreSettings, OrderItem } from '../types';

interface StorefrontProps {
  products: Product[];
  settings: StoreSettings;
  cart: OrderItem[];
  addToCart: (product: Product) => void;
  updateCartQuantity: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  onCheckout: (customerDetails: { name: string; phone: string; address: string; notes: string; paymentMethod: string }) => void;
}

const CATEGORIES: Category[] = [
  'Fashion',
  'Hijab',
  'Makanan',
  'Minuman',
  'Aksesoris',
  'Perlengkapan Rumah',
  'Produk Digital'
];

export const Storefront: React.FC<StorefrontProps> = ({
  products,
  settings,
  cart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  isCartOpen,
  setIsCartOpen,
  onCheckout,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);

  // Checkout Form State
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [checkoutAddress, setCheckoutAddress] = useState('');
  const [checkoutNotes, setCheckoutNotes] = useState('');
  const [checkoutPayment, setCheckoutPayment] = useState('Transfer BCA');
  const [orderSuccess, setOrderSuccess] = useState(false);

  const filteredProducts = products.filter(p => {
    const matchesCat = selectedCategory === 'Semua' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isFreeShipping = cartSubtotal >= settings.freeShippingThreshold;

  const handleFinalCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutName || !checkoutPhone || !checkoutAddress) {
      alert('Mohon lengkapi Nama, No WhatsApp, dan Alamat pengiriman!');
      return;
    }
    onCheckout({
      name: checkoutName,
      phone: checkoutPhone,
      address: checkoutAddress,
      notes: checkoutNotes,
      paymentMethod: checkoutPayment
    });
    setOrderSuccess(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-950/60 via-slate-900 to-slate-950 border-b border-slate-800/80 py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent_50%)]"></div>
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Toko Reseller & Katalog Resmi
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Belanja Mudah & Cepat Langsung via <span className="text-indigo-400">WhatsApp</span>
            </h1>
            <p className="text-slate-400 text-base sm:text-lg max-w-xl">
              {settings.tagline} Temukan koleksi Fashion, Hijab, Kuliner, Aksesoris, dan Produk Digital pilihan dengan harga terbaik.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#katalog"
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
              >
                Lihat Katalog Produk <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href={`https://wa.me/${settings.whatsappNumber}?text=Halo%20Admin,%20saya%20ingin%20bertanya%20mengenai%20produk%20di%20${settings.storeName}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm border border-slate-700 transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" /> Chat Admin WA
              </a>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900 aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80" 
                alt="Storefront Banner" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent flex items-end p-6">
                <div className="bg-slate-900/90 backdrop-blur-md p-4 rounded-xl border border-slate-700/50 w-full flex items-center justify-between">
                  <div>
                    <span className="text-xs text-indigo-400 font-semibold uppercase tracking-wider">Garansi 100% Aman</span>
                    <h4 className="text-sm font-bold text-white">Pengiriman Cepat & Respon Ramah</h4>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="katalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Katalog Produk Pilihan</h2>
            <p className="text-sm text-slate-400 mt-1">Pilih kategori atau cari produk yang Anda inginkan</p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
          <button
            onClick={() => setSelectedCategory('Semua')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${selectedCategory === 'Semua' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'}`}
          >
            Semua Produk
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800 mt-6">
            <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white">Produk tidak ditemukan</h3>
            <p className="text-sm text-slate-400 mt-1">Coba kata kunci lain atau pilih kategori berbeda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                className="group bg-slate-900 rounded-2xl border border-slate-800/80 overflow-hidden hover:border-slate-700 transition-all flex flex-col"
              >
                <div 
                  className="relative aspect-[4/3] overflow-hidden bg-slate-950 cursor-pointer"
                  onClick={() => setActiveProductModal(product)}
                >
                  <img 
                    src={product.imageUrl} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[11px] font-semibold text-indigo-400 border border-slate-800">
                    {product.category}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 
                      onClick={() => setActiveProductModal(product)}
                      className="font-semibold text-white text-base hover:text-indigo-400 transition-colors cursor-pointer line-clamp-1"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-500 block uppercase">Harga</span>
                      <span className="text-base font-bold text-indigo-400 tabular-nums">
                        Rp {product.price.toLocaleString('id-ID')}
                      </span>
                    </div>

                    <button
                      onClick={() => addToCart(product)}
                      className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-md transition-all flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Beli
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Product Detail Modal */}
      {activeProductModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setActiveProductModal(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/80 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="aspect-square bg-slate-950">
                <img 
                  src={activeProductModal.imageUrl} 
                  alt={activeProductModal.name} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="inline-block px-2.5 py-1 rounded-md bg-indigo-500/15 text-indigo-400 text-xs font-semibold">
                    {activeProductModal.category}
                  </div>
                  <h2 className="text-xl font-bold text-white">{activeProductModal.name}</h2>
                  <div className="text-2xl font-extrabold text-indigo-400 tabular-nums">
                    Rp {activeProductModal.price.toLocaleString('id-ID')}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activeProductModal.description}
                  </p>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
                    <span className="font-semibold text-slate-300 block">Keunggulan Produk:</span>
                    <p>{activeProductModal.features}</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800 flex gap-3">
                  <button
                    onClick={() => {
                      addToCart(activeProductModal);
                      setActiveProductModal(null);
                      setIsCartOpen(true);
                    }}
                    className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" /> Masukkan Keranjang
                  </button>
                  <a
                    href={`https://wa.me/${settings.whatsappNumber}?text=Halo%20Admin,%20saya%20mau%20pesan%20${encodeURIComponent(activeProductModal.name)}%20seharga%20Rp%20${activeProductModal.price.toLocaleString('id-ID')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" /> Order WA
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart & Checkout Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300">
            
            {/* Drawer Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-white text-lg">Keranjang Belanja</h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {orderSuccess ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
                  <h3 className="text-xl font-bold text-white">Pesanan Berhasil Dibuat!</h3>
                  <p className="text-sm text-slate-400">
                    WhatsApp Anda akan terbuka otomatis untuk mengirimkan detail pesanan ke admin toko.
                  </p>
                  <button
                    onClick={() => { setOrderSuccess(false); setIsCartOpen(false); }}
                    className="px-6 py-2.5 bg-indigo-600 text-white text-xs font-semibold rounded-xl"
                  >
                    Kembali Belanja
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-16 text-slate-500">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Keranjang belanja masih kosong.</p>
                </div>
              ) : (
                <>
                  <div className="space-y-3">
                    {cart.map(item => (
                      <div key={item.productId} className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                        <img src={item.imageUrl} alt={item.productName} className="w-14 h-14 object-cover rounded-lg" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-white text-sm truncate">{item.productName}</h4>
                          <span className="text-xs text-indigo-400 font-bold">Rp {item.price.toLocaleString('id-ID')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => updateCartQuantity(item.productId, -1)}
                            className="p-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-white w-5 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQuantity(item.productId, 1)}
                            className="p-1 rounded bg-slate-800 text-slate-300 hover:bg-slate-700"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button 
                            onClick={() => removeFromCart(item.productId)}
                            className="p-1 text-rose-400 hover:text-rose-300 ml-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Checkout Form */}
                  <form onSubmit={handleFinalCheckout} className="space-y-4 pt-4 border-t border-slate-800">
                    <h4 className="font-semibold text-white text-sm">Informasi Pengiriman Pelanggan</h4>
                    
                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Nama Lengkap</label>
                      <input
                        type="text"
                        required
                        placeholder="cth. Budi Santoso"
                        value={checkoutName}
                        onChange={(e) => setCheckoutName(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">No WhatsApp</label>
                      <input
                        type="text"
                        required
                        placeholder="cth. 08123456789"
                        value={checkoutPhone}
                        onChange={(e) => setCheckoutPhone(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Alamat Lengkap</label>
                      <textarea
                        required
                        rows={2}
                        placeholder="Nama jalan, nomor rumah, kecamatan, kota..."
                        value={checkoutAddress}
                        onChange={(e) => setCheckoutAddress(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Metode Pembayaran</label>
                      <select
                        value={checkoutPayment}
                        onChange={(e) => setCheckoutPayment(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                      >
                        <option value="Transfer BCA">Transfer BCA</option>
                        <option value="Transfer Mandiri">Transfer Mandiri</option>
                        <option value="QRIS / E-Wallet">QRIS / E-Wallet (GoPay/OVO/DANA)</option>
                        <option value="COD (Bayar di Tempat)">COD (Bayar di Tempat)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Catatan Pesanan (Opsional)</label>
                      <input
                        type="text"
                        placeholder="cth. Warna hitam size L"
                        value={checkoutNotes}
                        onChange={(e) => setCheckoutNotes(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* Drawer Footer */}
            {!orderSuccess && cart.length > 0 && (
              <div className="p-5 border-t border-slate-800 bg-slate-950 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Total Pembayaran:</span>
                  <span className="text-lg font-bold text-indigo-400 tabular-nums">
                    Rp {cartSubtotal.toLocaleString('id-ID')}
                  </span>
                </div>
                <button
                  onClick={handleFinalCheckout}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> Pesan Sekarang via WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
