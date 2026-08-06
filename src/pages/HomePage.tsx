import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { menuItems } from '../data/menuData';
import { Page } from '../types';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

function DietDot({ tag }: { tag: string }) {
  return (
    <span className={`inline-flex items-center justify-center w-3 h-3 rounded-full border ${
      tag === 'veg' ? 'border-leaf-600' : 'border-terracotta-700'
    }`}>
      <span className={`w-1.5 h-1.5 rounded-full ${tag === 'veg' ? 'bg-leaf-600' : 'bg-terracotta-700'}`} />
    </span>
  );
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const { addItem } = useCart();
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const specials = menuItems.filter(i => i.isSpecial);
  
  const galleryImages = [
    'https://images.pexels.com/photos/3926133/pexels-photo-3926133.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=800',
    'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
  ];

  return (
    <div className="bg-rice font-sans text-charcoal overflow-x-hidden">
      
      {/* ===== EDITORIAL HERO (STAGGERED) ===== */}
      <section className="relative min-h-screen flex flex-col md:flex-row pt-16 md:pt-0">
        {/* Background Large Type */}
        <div className="absolute top-20 left-10 md:left-20 font-serif text-[20rem] md:text-[35rem] leading-none text-charcoal/[0.03] select-none pointer-events-none z-0">
          র
        </div>

        <div className="flex-1 flex flex-col justify-center px-6 md:px-16 lg:px-24 py-20 z-10">
          <div className="relative">
            <p className="font-sans text-xs tracking-[0.4em] uppercase text-terracotta-700 mb-8 font-semibold flex items-center gap-4">
              <span className="w-12 h-[1px] bg-terracotta-700/30" />
              Est. Kolkata — 2025
            </p>
            <h1 className="font-serif text-7xl md:text-9xl lg:text-[10rem] leading-[0.85] text-charcoal mb-10 tracking-tighter">
              Purely<br />
              <span className="italic text-terracotta-800 ml-12 md:ml-24">Bengali</span><br />
              Soul.
            </h1>
            <p className="font-sans text-lg text-charcoal/60 leading-relaxed max-w-sm mb-14 md:ml-12 border-l border-charcoal/10 pl-8">
              We don't just cook meals; we preserve memories. Authentic flavors, cold-pressed oils, and hand-ground spices delivered daily.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 items-start md:ml-12">
              <button
                onClick={() => { onNavigate('menu'); window.scrollTo({ top: 0 }); }}
                className="group relative inline-flex items-center justify-center px-10 py-5 text-xs font-bold tracking-[0.3em] uppercase text-rice bg-charcoal overflow-hidden transition-all hover:pr-14"
              >
                <span className="relative z-10">View Menu</span>
                <div className="absolute inset-0 bg-terracotta-800 transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex-1 relative md:min-h-screen bg-charcoal">
          <div className="absolute inset-0 overflow-hidden">
            <img 
              src="https://images.pexels.com/photos/3926133/pexels-photo-3926133.jpeg?auto=compress&cs=tinysrgb&w=1200" 
              alt="Bengali cuisine" 
              className="absolute inset-0 w-full h-full object-cover grayscale-[20%]"
              style={{ transform: `translateY(${offsetY * 0.1}px) scale(1.1)` }}
            />
          </div>
          <div className="absolute inset-0 bg-charcoal/20" />
          
          {/* Overlapping Floating Element */}
          <div className="hidden lg:block absolute -left-20 bottom-24 bg-rice p-10 shadow-2xl border border-charcoal/5 max-w-xs z-20">
            <p className="font-serif text-xl italic text-charcoal mb-4">"The shorshe ilish tastes exactly like home."</p>
            <p className="font-sans text-[10px] tracking-widest uppercase text-charcoal/40">— Priya Banerjee, Customer</p>
          </div>
        </div>
      </section>

      {/* ===== MANIFESTO (ASYMMETRIC) ===== */}
      <section className="py-32 px-6 md:px-16 lg:px-24 relative overflow-hidden">
        {/* Vertical Side Label */}
        <div className="hidden xl:block absolute left-10 top-1/2 -translate-y-1/2 -rotate-90 origin-center whitespace-nowrap">
          <span className="font-sans text-[10px] tracking-[0.5em] uppercase text-charcoal/20 font-bold">THE DAILY KITCHEN MANIFESTO</span>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-20 items-center">
          <div className="md:w-1/2 relative">
             <div className="aspect-[3/4] overflow-hidden bg-charcoal shadow-2xl transform -rotate-2">
                <img 
                  src="https://images.pexels.com/photos/4117545/pexels-photo-4117545.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Process" 
                  className="w-full h-full object-cover opacity-80"
                />
             </div>
             {/* Staggered text overlay */}
             <div className="absolute -right-12 -bottom-12 bg-terracotta-800 text-rice p-8 md:p-12 max-w-sm rotate-2">
                <h3 className="font-serif text-3xl mb-4">Zero Shortcuts.</h3>
                <p className="font-sans text-sm text-rice/70 leading-relaxed">
                  Hand-ground spices (Bata moshla) and cold-pressed oils. We cook like it's for family, because it is.
                </p>
             </div>
          </div>
          
          <div className="md:w-1/2 space-y-12 md:pl-12">
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.9] text-charcoal">
              We reject the industrialization of <span className="italic text-charcoal/50">food.</span>
            </h2>
            <div className="space-y-6 border-l border-charcoal/10 pl-10">
              <p className="font-sans text-charcoal/70 leading-relaxed text-lg italic">
                Our kitchen operates exactly like a traditional household: fresh from the market at dawn, served hot by lunch.
              </p>
              <ul className="space-y-4 pt-6">
                {[
                  { label: 'Sourcing', value: 'Local Markets' },
                  { label: 'Technique', value: 'Traditional' },
                  { label: 'Quality', value: 'FSSAI Certified' },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-6 group">
                    <span className="w-8 h-[1px] bg-charcoal/20 group-hover:w-12 group-hover:bg-terracotta-800 transition-all" />
                    <span className="font-sans text-[10px] tracking-widest uppercase text-charcoal/40 font-bold">{item.label}</span>
                    <span className="font-serif text-xl text-charcoal">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TODAY'S SPECIALS (MODERN EDITORIAL) ===== */}
      <section className="py-32 px-6 md:px-16 lg:px-24 bg-charcoal text-rice relative">
        {/* Large Decorative Number */}
        <div className="absolute right-0 top-0 font-serif text-[25rem] leading-none text-rice/[0.02] select-none pointer-events-none">
          ০৫
        </div>

        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8 relative z-10">
            <div>
              <p className="font-sans text-xs tracking-[0.4em] uppercase text-mustard-500 font-bold mb-4">Today's Selection</p>
              <h2 className="font-serif text-6xl md:text-8xl text-rice tracking-tighter">Chef's <br className="md:hidden" /><span className="italic text-rice/50">Specials</span></h2>
            </div>
            <button
              onClick={() => { onNavigate('menu'); window.scrollTo({ top: 0 }); }}
              className="font-sans text-xs tracking-[0.3em] uppercase text-rice border-b border-rice/30 pb-2 hover:border-mustard-500 hover:text-mustard-500 transition-all"
            >
              Discover Full Menu — 
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20">
            {specials.map((item, idx) => (
              <div key={item.id} className={`group flex flex-col ${idx === 1 ? 'md:mt-24' : ''}`}>
                <div className="relative overflow-hidden aspect-[4/5] mb-8 bg-rice/5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 grayscale-[40%] group-hover:grayscale-0"
                  />
                  <div className="absolute top-6 left-6 flex flex-col items-center">
                    <span className="font-serif text-4xl text-rice/20 leading-none">0{idx + 1}</span>
                    <div className="w-[1px] h-12 bg-rice/20 mt-2" />
                  </div>
                </div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-serif text-3xl text-rice mb-1">{item.name}</h3>
                    <div className="flex items-center gap-3">
                      <DietDot tag={item.tag} />
                      <p className="font-sans text-[10px] text-rice/30 tracking-widest uppercase">{item.bengaliName}</p>
                    </div>
                  </div>
                  <span className="font-serif text-2xl text-mustard-500">₹{item.price}</span>
                </div>
                <p className="font-sans text-sm text-rice/40 leading-relaxed mb-8 flex-1">{item.description}</p>
                
                <button
                  onClick={() => addItem(item)}
                  className="group inline-flex items-center gap-4 font-sans text-[10px] tracking-[0.3em] uppercase text-rice/60 hover:text-rice transition-colors"
                >
                  <span className="w-8 h-[1px] bg-rice/20 group-hover:w-12 group-hover:bg-mustard-500 transition-all" />
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VISUAL DIARY (FULL BLEED) ===== */}
      <section className="relative h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0 flex">
           {galleryImages.slice(0, 4).map((img, idx) => (
             <div key={idx} className="flex-1 relative h-full group overflow-hidden border-r border-rice/10 last:border-0">
               <img src={img} className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110" alt="Gallery" />
               <div className="absolute inset-0 bg-charcoal/30 group-hover:bg-transparent transition-all duration-700" />
             </div>
           ))}
        </div>
        <div className="relative z-10 bg-rice p-12 md:p-20 text-center max-w-xl shadow-2xl">
           <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-terracotta-700 mb-6 font-bold">Behind the Scenes</p>
           <h2 className="font-serif text-5xl mb-8 text-charcoal leading-tight tracking-tighter">The Visual <br /><span className="italic text-charcoal/50">Chronicle</span></h2>
           <button
             onClick={() => { onNavigate('gallery'); window.scrollTo({ top: 0 }); }}
             className="px-10 py-5 bg-charcoal text-rice text-[10px] font-bold tracking-[0.3em] uppercase hover:bg-terracotta-800 transition-all"
           >
             Open Gallery
           </button>
        </div>
      </section>

      {/* ===== FINAL QUOTE (ASYMMETRIC) ===== */}
      <section className="py-40 px-6 bg-rice text-charcoal relative">
         <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="font-serif text-9xl text-terracotta-800/10 leading-none absolute -top-20 left-1/2 -translate-x-1/2 select-none">"</span>
            <h2 className="font-serif text-4xl md:text-6xl italic leading-tight mb-16 tracking-tight">
              Bengali food is not a cuisine, it is an emotion served on a plate.
            </h2>
            <div className="flex flex-col items-center">
              <div className="w-16 h-[1px] bg-charcoal/20 mb-6" />
              <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-charcoal/40 font-bold mb-2">Our Philosophy</p>
              <p className="font-serif text-xl">Panchforon Daily Kitchen</p>
            </div>
         </div>
      </section>
    </div>
  );
}
