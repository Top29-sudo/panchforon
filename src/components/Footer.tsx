import { useState } from 'react';
import { Phone, MapPin, Instagram, Facebook, Send, ChefHat } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder: integrate with newsletter provider
    alert(`Thank you! We'll notify you at ${email} when we launch deliveries in your area.`);
    setEmail('');
  };

  return (
    <footer className="bg-charcoal text-rice border-t border-charcoal/10 font-sans">
      <div className="max-w-[1400px] mx-auto px-6 md:px-16 lg:px-24 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20">
          {/* Brand */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex flex-col items-start">
              <img src="/logo.svg" alt="Panchforon Logo" className="h-24 md:h-32 w-auto object-contain mb-2" />
              <div className="text-rice/50 text-sm tracking-[0.3em] uppercase">Daily Kitchen</div>
            </div>
            <p className="font-serif text-2xl italic text-rice/70 leading-snug max-w-sm">
              "রান্নায় ঐতিহ্য,<br />পরিবেশনে ভালোবাসা"<br />Tradition in cooking, love in serving.
            </p>
            <p className="font-sans text-sm text-rice/40 leading-relaxed max-w-sm">
              Authentic Bengali daily meals, cooked fresh every morning. No shortcuts. FSSAI: 21325011002348
            </p>

            {/* Newsletter Signup */}
            <form onSubmit={handleSubscribe} className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-transparent border border-rice/20 px-4 py-3 font-sans text-sm text-rice placeholder-rice/30 focus:outline-none focus:border-mustard-500 transition-colors rounded"
                required
              />
              <button
                type="submit"
                className="bg-mustard-500 text-charcoal px-6 py-3 font-sans text-xs tracking-widest uppercase font-bold hover:bg-mustard-400 transition-all flex items-center justify-center gap-2"
              >
                <Send size={14} /> Subscribe
              </button>
            </form>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-rice/30 border-b border-rice/10 pb-3">
              Navigation
            </h4>
            <ul className="space-y-3">
              {(['home', 'menu', 'gallery', 'about', 'contact'] as Page[]).map(page => (
                <li key={page}>
                  <button
                    onClick={() => { onNavigate(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="font-sans text-sm tracking-widest uppercase text-rice/60 hover:text-rice transition-colors capitalize"
                  >
                    {page === 'home' ? 'Home' : page}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery & Hours */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-rice/30 border-b border-rice/10 pb-3">
              Logistics
            </h4>
            <ul className="space-y-2 font-sans text-xs text-rice/60">
              <li>Salt Lake</li>
              <li>New Town</li>
              <li>Lake Town</li>
              <li>Bidhannagar</li>
            </ul>
            <div className="pt-4 mt-4 border-t border-rice/10">
              <p className="font-sans text-sm tracking-[0.2em] uppercase text-rice/30 mb-2">Kitchen Hours</p>
              <div className="font-sans text-xs text-rice/60 space-y-1">
                <p>Mon–Sat: 7am – 9pm</p>
                <p>Sun: 8am – 3pm</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-rice/30 border-b border-rice/10 pb-3">
              Contact
            </h4>
            <div className="space-y-4">
              <a href="tel:+919830880003" className="flex items-center gap-4 group">
                <div className="w-8 h-8 border border-rice/20 flex items-center justify-center group-hover:bg-rice group-hover:text-charcoal transition-all">
                  <Phone size={14} strokeWidth={1.5} />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-[10px] tracking-widest uppercase text-rice/40">Jhinuk Chaudhuri</span>
                  <span className="font-sans text-sm tracking-widest uppercase text-rice/60 group-hover:text-rice transition-colors">+91 98308 80003</span>
                </div>
              </a>
              <a href="tel:+919433137260" className="flex items-center gap-4 group">
                <div className="w-8 h-8 border border-rice/20 flex items-center justify-center group-hover:bg-rice group-hover:text-charcoal transition-all">
                  <Phone size={14} strokeWidth={1.5} />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-[10px] tracking-widest uppercase text-rice/40">Kakali Ganguly</span>
                  <span className="font-sans text-sm tracking-widest uppercase text-rice/60 group-hover:text-rice transition-colors">+91 94331 37260</span>
                </div>
              </a>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 border border-rice/20 flex items-center justify-center flex-shrink-0">
                  <MapPin size={14} strokeWidth={1.5} />
                </div>
                <span className="font-sans text-xs text-rice/60 leading-relaxed mt-1">
                  19A, M.L.GARDEN LANE,<br />
                  Rammohan Place, Konnagar,<br />
                  West Bengal 712235
                </span>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3 pt-4">
              <a href="https://instagram.com/panchforon" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-rice/20 flex items-center justify-center text-rice/50 hover:bg-rice hover:text-charcoal transition-all">
                <Instagram size={14} strokeWidth={1.5} />
              </a>
              <a href="https://facebook.com/panchforon" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-rice/20 flex items-center justify-center text-rice/50 hover:bg-rice hover:text-charcoal transition-all">
                <Facebook size={14} strokeWidth={1.5} />
              </a>
              <a href="#about" onClick={() => onNavigate('about')} className="w-10 h-10 border border-rice/20 flex items-center justify-center text-rice/50 hover:bg-rice hover:text-charcoal transition-all">
                <ChefHat size={14} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-8 border-t border-rice/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm tracking-[0.1em] uppercase font-sans text-rice/30">
          <p>© 2025 Panchforon. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-rice/30 inline-block" />
              FSSAI: 21325011002348
            </span>
            <button
              onClick={() => onNavigate('about')}
              className="hover:text-rice/60 cursor-pointer transition-colors"
            >
              Privacy
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-rice/60 cursor-pointer transition-colors"
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
