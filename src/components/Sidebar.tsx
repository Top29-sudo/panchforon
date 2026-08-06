import { useState } from 'react';
import { ShoppingBag, Menu, X, Instagram, Facebook, Home, UtensilsCrossed, Image, Info, PhoneCall, ChefHat, Receipt } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Page } from '../types';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navLinks: { label: string; page: Page; icon: any }[] = [
  { label: 'Home', page: 'home', icon: Home },
  { label: 'Menu', page: 'menu', icon: UtensilsCrossed },
  { label: 'Gallery', page: 'gallery', icon: Image },
  { label: 'About', page: 'about', icon: ChefHat },
  { label: 'Contact', page: 'contact', icon: PhoneCall },
  { label: 'Checkout', page: 'checkout', icon: Receipt },
];

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { count, openCart } = useCart();
  const [expanded, setExpanded] = useState(false);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setExpanded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Desktop Sidebar Strip */}
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-20 bg-rice border-r border-charcoal/10 flex-col items-center py-8 z-[60]">
        <button
          onClick={() => handleNav('home')}
          className="w-12 h-12 mb-12 overflow-hidden flex items-center justify-center group transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-charcoal focus:ring-offset-2"
          aria-label="Go to homepage"
        >
          <img src="/logo.svg" alt="Logo" className="w-full h-full object-cover" />
        </button>

        <div className="flex-1 flex flex-col gap-8">
          <button
            onClick={() => setExpanded(true)}
            className="w-10 h-10 flex items-center justify-center text-charcoal/60 hover:text-charcoal hover:bg-charcoal/5 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-charcoal"
            aria-label="Open menu"
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>

          <button
            onClick={openCart}
            className="relative w-10 h-10 flex items-center justify-center text-charcoal/60 hover:text-charcoal hover:bg-charcoal/5 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-charcoal"
            aria-label="Open cart"
          >
            <ShoppingBag size={24} strokeWidth={1.5} />
            {count > 0 && (
              <span className="absolute top-0 right-0 w-5 h-5 bg-terracotta-800 text-rice text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
                {count}
              </span>
            )}
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <a href="https://instagram.com/panchforon" target="_blank" rel="noopener noreferrer" className="text-charcoal/30 hover:text-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-charcoal rounded-full p-2">
            <Instagram size={18} strokeWidth={1.5} />
          </a>
          <a href="https://facebook.com/panchforon" target="_blank" rel="noopener noreferrer" className="text-charcoal/30 hover:text-charcoal transition-colors focus:outline-none focus:ring-2 focus:ring-charcoal rounded-full p-2">
            <Facebook size={18} strokeWidth={1.5} />
          </a>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <nav className="md:hidden fixed top-0 left-0 right-0 h-16 bg-rice border-b border-charcoal/10 flex items-center justify-between px-6 z-50">
        <button
          onClick={() => setExpanded(true)}
          className="text-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal rounded-full p-2"
          aria-label="Open menu"
        >
          <Menu size={24} strokeWidth={1.5} />
        </button>

        <button onClick={() => handleNav('home')} className="h-10 w-20 overflow-hidden">
          <img src="/logo.svg" alt="Logo" className="w-full h-full object-cover" />
        </button>

        <button
          onClick={openCart}
          className="relative text-charcoal focus:outline-none focus:ring-2 focus:ring-charcoal rounded-full p-2"
          aria-label="Open cart"
        >
          <ShoppingBag size={22} strokeWidth={1.5} />
          {count > 0 && (
            <span className="absolute -top-1 -right-2 w-5 h-5 bg-terracotta-800 text-rice text-[10px] font-bold flex items-center justify-center rounded-full">
              {count}
            </span>
          )}
        </button>
      </nav>

      {/* Navigation Overlay (Drawer) */}
      <div
        className={`fixed inset-0 z-[70] transition-opacity duration-500 ${
          expanded ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-charcoal/20 backdrop-blur-sm"
          onClick={() => setExpanded(false)}
        />

        {/* Drawer Content */}
        <div
          className={`absolute left-0 top-0 h-full w-full max-w-[320px] bg-rice shadow-2xl transition-transform duration-500 ease-out flex flex-col ${
            expanded ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="p-8 flex items-center justify-between border-b border-charcoal/5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 overflow-hidden">
                <img src="/logo.svg" alt="Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="block font-serif text-xl text-charcoal">Panchforon</span>
                <span className="block font-sans text-[10px] tracking-[0.2em] uppercase text-charcoal/40">Daily Kitchen</span>
              </div>
            </div>
            <button
              onClick={() => setExpanded(false)}
              className="w-10 h-10 flex items-center justify-center text-charcoal/40 hover:text-charcoal hover:bg-charcoal/5 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-charcoal"
              aria-label="Close menu"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex-1 px-4 py-8 overflow-y-auto">
            <ul className="space-y-2">
              {navLinks.map(({ label, page, icon: Icon }) => (
                <li key={page}>
                  <button
                    onClick={() => handleNav(page)}
                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all group ${
                      currentPage === page
                        ? 'bg-charcoal text-rice shadow-lg translate-x-2'
                        : 'text-charcoal/60 hover:bg-charcoal/5 hover:text-charcoal'
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.5} className={currentPage === page ? 'text-mustard-400' : 'text-charcoal/30 group-hover:text-charcoal'} />
                    <span className="font-sans text-sm uppercase tracking-[0.2em] font-medium">{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="p-8 border-t border-charcoal/5 space-y-6">
            <div className="space-y-2">
              <p className="font-sans text-[10px] tracking-widest uppercase text-charcoal/30">Connect</p>
              <div className="flex gap-4">
                <a href="https://instagram.com/panchforon" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-charcoal/10 flex items-center justify-center rounded-xl text-charcoal/60 hover:bg-charcoal hover:text-rice transition-all focus:outline-none focus:ring-2 focus:ring-charcoal">
                  <Instagram size={18} strokeWidth={1.5} />
                </a>
                <a href="https://facebook.com/panchforon" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-charcoal/10 flex items-center justify-center rounded-xl text-charcoal/60 hover:bg-charcoal hover:text-rice transition-all focus:outline-none focus:ring-2 focus:ring-charcoal">
                  <Facebook size={18} strokeWidth={1.5} />
                </a>
              </div>
            </div>

            <p className="font-sans text-[10px] leading-relaxed text-charcoal/30 uppercase tracking-tighter">
              © 2025 Panchforon.<br />Authentic Bengali Daily Meals.<br />FSSAI: 21325011002348
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
