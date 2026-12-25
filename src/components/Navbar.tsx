import React from 'react';
import { ShoppingBag, Store, ShieldCheck, Share2, Menu, X } from 'lucide-react';
import { StoreSettings } from '../types';

interface NavbarProps {
  viewMode: 'admin' | 'store';
  setViewMode: (mode: 'admin' | 'store') => void;
  settings: StoreSettings;
  cartCount: number;
  openCart: () => void;
  openShareModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  viewMode,
  setViewMode,
  settings,
  cartCount,
  openCart,
  openShareModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => setViewMode('store')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20">
            A
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap">
              {settings.storeName}
            </span>
            <span className="block text-[10px] text-indigo-400 font-medium uppercase tracking-wider">
              Reseller & AI Studio
            </span>
          </div>
        </div>

        {/* Zone 2: Navigation Links (Single-line, nowrap) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <button 
            onClick={() => setViewMode('store')}
            className={`transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${viewMode === 'store' ? 'text-indigo-400 font-semibold' : 'hover:text-white'}`}
          >
            <Store className="w-4 h-4" />
            Toko Online
          </button>
          <button 
            onClick={() => setViewMode('admin')}
            className={`transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 ${viewMode === 'admin' ? 'text-indigo-400 font-semibold' : 'hover:text-white'}`}
          >
            <ShieldCheck className="w-4 h-4" />
            Admin & AI Studio
          </button>
          <a 
            href="#kategori" 
            onClick={() => setViewMode('store')}
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Kategori
          </a>
          <a 
            href="https://wa.me/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Bantuan WA
          </a>
        </nav>

        {/* Zone 3: Primary Action & Tools */}
        <div className="flex items-center gap-3 shrink-0">
          {viewMode === 'store' && (
            <button
              onClick={openCart}
              className="relative p-2.5 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
              title="Keranjang Belanja"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          <button
            onClick={openShareModal}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/25 transition-all whitespace-nowrap"
          >
            <Share2 className="w-4 h-4" />
            Bagikan Link Toko
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-800 text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-3">
          <button
            onClick={() => { setViewMode('store'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${viewMode === 'store' ? 'bg-indigo-600/20 text-indigo-400' : 'text-slate-300'}`}
          >
            <Store className="w-4 h-4" /> Toko Online Pelanggan
          </button>
          <button
            onClick={() => { setViewMode('admin'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${viewMode === 'admin' ? 'bg-indigo-600/20 text-indigo-400' : 'text-slate-300'}`}
          >
            <ShieldCheck className="w-4 h-4" /> Dashboard Admin & AI Studio
          </button>
          <button
            onClick={() => { openShareModal(); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 text-indigo-400 bg-indigo-950/50"
          >
            <Share2 className="w-4 h-4" /> Bagikan Link Toko ke Pelanggan
          </button>
        </div>
      )}
    </header>
  );
};
