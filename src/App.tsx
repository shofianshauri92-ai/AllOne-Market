import React, { useState, useEffect } from 'react';
import { 
  Store, ShieldCheck, Package, Users, ShoppingBag, 
  Camera, Layout, Video, MessageSquare, Calendar, DollarSign, Settings as SettingsIcon, LayoutDashboard, Menu, X 
} from 'lucide-react';
import { Product, Supplier, Order, Customer, StoreSettings, OrderItem } from './types';
import { initialProducts, initialSuppliers, initialOrders, initialCustomers, initialSettings } from './data/initialData';
import { Navbar } from './components/Navbar';
import { Storefront } from './components/Storefront';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminProducts } from './components/AdminProducts';
import { AdminSuppliers } from './components/AdminSuppliers';
import { AdminOrders } from './components/AdminOrders';
import { AdminCustomers } from './components/AdminCustomers';
import { AdminAIFoto } from './components/AdminAIFoto';
import { AdminAIPoster } from './components/AdminAIPoster';
import { AdminAIVideo } from './components/AdminAIVideo';
import { AdminAICaption } from './components/AdminAICaption';
import { AdminCalendar } from './components/AdminCalendar';
import { AdminFinance } from './components/AdminFinance';
import { AdminSettings } from './components/AdminSettings';
import { ShareModal } from './components/ShareModal';

export default function App() {
  // LocalStorage persistence initialization
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('allinone_products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [suppliers, setSuppliers] = useState<Supplier[]>(() => {
    const saved = localStorage.getItem('allinone_suppliers');
    return saved ? JSON.parse(saved) : initialSuppliers;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('allinone_orders');
    return saved ? JSON.parse(saved) : initialOrders;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('allinone_customers');
    return saved ? JSON.parse(saved) : initialCustomers;
  });

  const [settings, setSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem('allinone_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  const [cart, setCart] = useState<OrderItem[]>([]);
  const [viewMode, setViewMode] = useState<'admin' | 'store'>('store');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [adminSidebarOpen, setAdminSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('allinone_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('allinone_suppliers', JSON.stringify(suppliers));
  }, [suppliers]);

  useEffect(() => {
    localStorage.setItem('allinone_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('allinone_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('allinone_settings', JSON.stringify(settings));
  }, [settings]);

  // Cart actions
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, {
        productId: product.id,
        productName: product.name,
        price: product.price,
        quantity: 1,
        imageUrl: product.imageUrl
      }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as OrderItem[]);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const handleCheckout = (customerDetails: { name: string; phone: string; address: string; notes: string; paymentMethod: string }) => {
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    // Calculate profit
    let totalProfit = 0;
    cart.forEach(item => {
      const prod = products.find(p => p.id === item.productId);
      if (prod) {
        totalProfit += (prod.price - prod.capitalPrice) * item.quantity;
      } else {
        totalProfit += item.price * 0.3 * item.quantity; // default 30% margin
      }
    });

    const newOrderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 16);

    const newOrder: Order = {
      id: newOrderId,
      customerName: customerDetails.name,
      customerPhone: customerDetails.phone,
      customerAddress: customerDetails.address,
      items: [...cart],
      totalAmount,
      totalProfit,
      status: 'Masuk',
      paymentMethod: customerDetails.paymentMethod,
      notes: customerDetails.notes,
      createdAt: nowStr
    };

    setOrders([newOrder, ...orders]);

    // Update or add customer
    setCustomers(prev => {
      const existing = prev.find(c => c.phone === customerDetails.phone);
      if (existing) {
        return prev.map(c => c.phone === customerDetails.phone ? {
          ...c,
          totalOrders: c.totalOrders + 1,
          totalSpent: c.totalSpent + totalAmount,
          lastOrderDate: nowStr.substring(0, 10),
          address: customerDetails.address
        } : c);
      }
      return [{
        id: `cust-${Date.now()}`,
        name: customerDetails.name,
        phone: customerDetails.phone,
        totalOrders: 1,
        totalSpent: totalAmount,
        lastOrderDate: nowStr.substring(0, 10),
        address: customerDetails.address
      }, ...prev];
    });

    // Construct WhatsApp message URL
    const itemsListText = cart.map(i => `- ${i.productName} (${i.quantity}x) @ Rp ${i.price.toLocaleString('id-ID')}`).join('\n');
    const waMessage = encodeURIComponent(
      `Halo Admin *${settings.storeName}*,\n\nSaya ingin memesan produk berikut:\n\n${itemsListText}\n\n*Total Pembayaran: Rp ${totalAmount.toLocaleString('id-ID')}*\nMetode Pembayaran: ${customerDetails.paymentMethod}\n\n*Data Pengirim:* \nNama: ${customerDetails.name}\nNo HP: ${customerDetails.phone}\nAlamat: ${customerDetails.address}\nCatatan: ${customerDetails.notes || '-'}\n\nMohon segera diproses ya kak. Terima kasih!`
    );

    // Clear cart and open WhatsApp
    setCart([]);
    window.open(`https://wa.me/${settings.whatsappNumber}?text=${waMessage}`, '_blank');
  };

  // Product management actions
  const addProduct = (prod: Omit<Product, 'id' | 'salesCount' | 'createdAt'>) => {
    const newProd: Product = {
      ...prod,
      id: `prod-${Date.now()}`,
      salesCount: 0,
      createdAt: new Date().toISOString().substring(0, 10)
    };
    setProducts([newProd, ...products]);
  };

  const updateProduct = (updated: Product) => {
    setProducts(products.map(p => p.id === updated.id ? updated : p));
  };

  const deleteProduct = (id: string) => {
    if (confirm('Yakin ingin menghapus produk ini?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const addSupplier = (sup: Omit<Supplier, 'id'>) => {
    const newSup: Supplier = { ...sup, id: `sup-${Date.now()}` };
    setSuppliers([...suppliers, newSup]);
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Top Navbar */}
      <Navbar
        viewMode={viewMode}
        setViewMode={setViewMode}
        settings={settings}
        cartCount={cartCount}
        openCart={() => setIsCartOpen(true)}
        openShareModal={() => setIsShareModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {viewMode === 'store' ? (
          <Storefront
            products={products}
            settings={settings}
            cart={cart}
            addToCart={addToCart}
            updateCartQuantity={updateCartQuantity}
            removeFromCart={removeFromCart}
            isCartOpen={isCartOpen}
            setIsCartOpen={setIsCartOpen}
            onCheckout={handleCheckout}
          />
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
            
            {/* Admin Sidebar Navigation */}
            <aside className={`md:w-64 shrink-0 space-y-2 ${adminSidebarOpen ? 'block' : 'hidden md:block'}`}>
              <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-2 block">Menu Utama</span>
                
                {[
                  { id: 'dashboard', label: 'Ringkasan Bisnis', icon: LayoutDashboard },
                  { id: 'produk', label: 'Katalog Produk', icon: Package },
                  { id: 'supplier', label: 'Data Supplier', icon: Users },
                  { id: 'pesanan', label: 'Kelola Pesanan', icon: ShoppingBag },
                  { id: 'pelanggan', label: 'Database Pelanggan', icon: Users },
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id); setAdminSidebarOpen(false); }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${activeTab === item.id ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                      <Icon className="w-4 h-4" /> {item.label}
                    </button>
                  );
                })}

                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 pt-4 mb-2 block">AI Marketing Studio</span>

                {[
                  { id: 'ai_foto', label: 'AI Foto Studio', icon: Camera },
                  { id: 'ai_poster', label: 'AI Poster Designer', icon: Layout },
                  { id: 'ai_video', label: 'AI Video & Reels', icon: Video },
                  { id: 'ai_caption', label: 'AI Caption & Hashtag', icon: MessageSquare },
                  { id: 'calendar', label: 'Kalender Konten', icon: Calendar },
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id); setAdminSidebarOpen(false); }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${activeTab === item.id ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                      <Icon className="w-4 h-4" /> {item.label}
                    </button>
                  );
                })}

                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 pt-4 mb-2 block">Keuangan & Sistem</span>

                {[
                  { id: 'finance', label: 'Keuangan & Laporan', icon: DollarSign },
                  { id: 'settings', label: 'Pengaturan Toko', icon: SettingsIcon },
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id); setAdminSidebarOpen(false); }}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${activeTab === item.id ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                    >
                      <Icon className="w-4 h-4" /> {item.label}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Admin Content Panel */}
            <div className="flex-1 min-w-0">
              <div className="md:hidden mb-4 flex justify-between items-center bg-slate-900 p-4 rounded-xl border border-slate-800">
                <span className="text-xs font-bold text-white uppercase tracking-wider">Menu Admin: {activeTab}</span>
                <button
                  onClick={() => setAdminSidebarOpen(!adminSidebarOpen)}
                  className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-lg"
                >
                  {adminSidebarOpen ? 'Tutup Menu' : 'Buka Menu'}
                </button>
              </div>

              {activeTab === 'dashboard' && <AdminDashboard products={products} orders={orders} customers={customers} setActiveTab={setActiveTab} />}
              {activeTab === 'produk' && <AdminProducts products={products} suppliers={suppliers} addProduct={addProduct} updateProduct={updateProduct} deleteProduct={deleteProduct} setActiveTab={setActiveTab} />}
              {activeTab === 'supplier' && <AdminSuppliers suppliers={suppliers} addSupplier={addSupplier} />}
              {activeTab === 'pesanan' && <AdminOrders orders={orders} updateOrderStatus={updateOrderStatus} />}
              {activeTab === 'pelanggan' && <AdminCustomers customers={customers} />}
              {activeTab === 'ai_foto' && <AdminAIFoto products={products} />}
              {activeTab === 'ai_poster' && <AdminAIPoster products={products} />}
              {activeTab === 'ai_video' && <AdminAIVideo products={products} />}
              {activeTab === 'ai_caption' && <AdminAICaption products={products} />}
              {activeTab === 'calendar' && <AdminCalendar />}
              {activeTab === 'finance' && <AdminFinance orders={orders} />}
              {activeTab === 'settings' && <AdminSettings settings={settings} updateSettings={setSettings} />}
            </div>

          </div>
        )}
      </main>

      {/* Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        settings={settings}
      />
    </div>
  );
}
