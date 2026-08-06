import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { menuItems, categories } from '../data/menuData';
import { MenuItem } from '../types';
import { Flame, Filter } from 'lucide-react';

function DietDot({ tag }: { tag: string }) {
  return (
    <span className={`inline-flex items-center justify-center w-4 h-4 rounded-sm border flex-shrink-0 ${
      tag === 'veg' ? 'border-leaf-500' : 'border-terracotta-600'
    }`}>
      <span className={`w-1.5 h-1.5 rounded-full ${tag === 'veg' ? 'bg-leaf-500' : 'bg-terracotta-600'}`} />
    </span>
  );
}

function SpiceIndicator({ level }: { level: number }) {
  if (level === 0) return null;
  return (
    <div className="flex items-center gap-1">
      {[...Array(level)].map((_, i) => (
        <Flame key={i} size={10} className="text-terracotta-600 fill-current" />
      ))}
      {[...Array(3 - level)].map((_, i) => (
        <Flame key={i} size={10} className="text-charcoal/10" />
      ))}
    </div>
  );
}

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const { addItem } = useCart();
  // Asymmetric staggering: even cards are slightly offset downwards on desktop
  const isOffset = index % 2 === 1;

  return (
    <div className={`group flex flex-col transition-all duration-500 ${isOffset ? 'md:mt-16' : ''}`}>
      <div className="relative overflow-hidden aspect-[4/5] mb-6 bg-charcoal/5 shadow-xl">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
        />
        {item.isSpecial && (
          <div className="absolute top-4 left-4 bg-rice text-charcoal text-[10px] tracking-[0.3em] uppercase px-3 py-1 font-bold">
            Chef Special
          </div>
        )}
        {item.isBestSeller && (
          <div className="absolute top-4 right-4 bg-mustard-500 text-charcoal text-[10px] tracking-[0.3em] uppercase px-2 py-1 font-bold">
            Best Seller
          </div>
        )}
        {!item.available && (
          <div className="absolute inset-0 bg-rice/90 backdrop-blur-sm flex items-center justify-center z-20">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-charcoal border border-charcoal/10 px-6 py-3">
              Sold Out
            </span>
          </div>
        )}
        {item.nutritionalInfo && (
          <div className="absolute bottom-4 right-4 bg-charcoal/70 text-rice/70 group-hover:bg-charcoal group-hover:text-rice backdrop-blur-sm px-2 py-1 opacity-0 group-hover:opacity-100 transition-all text-[8px] text-center">
            {item.nutritionalInfo.calories}kcal • {item.nutritionalInfo.protein}p • {item.nutritionalInfo.carbs}c • {item.nutritionalInfo.fat}f
          </div>
        )}
      </div>

      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <DietDot tag={item.tag} />
            <span className="font-sans text-[10px] text-charcoal/40 tracking-[0.2em] uppercase">{item.tag}</span>
            <SpiceIndicator level={item.spiceLevel} />
          </div>
          <h3 className="font-serif text-3xl text-charcoal leading-tight">{item.name}</h3>
          <p className="font-sans text-[10px] text-charcoal/40 tracking-[0.3em] uppercase mt-1">{item.bengaliName}</p>
        </div>
        <span className="font-serif text-2xl text-terracotta-800">₹{item.price}</span>
      </div>

      <p className="font-sans text-sm text-charcoal/60 leading-relaxed mb-8 flex-1 border-l border-charcoal/5 pl-4">{item.description}</p>

      <button
        disabled={!item.available}
        onClick={() => item.available && addItem(item)}
        className={`w-full font-sans text-[10px] tracking-[0.3em] uppercase py-4 transition-all duration-500 border ${
          item.available
            ? 'border-charcoal text-charcoal hover:bg-terracotta-800 hover:border-terracotta-800 hover:text-rice'
            : 'border-charcoal/10 text-charcoal/30 cursor-not-allowed'
        }`}
      >
        {item.available ? 'Add to Cart' : 'Unavailable'}
      </button>
    </div>
  );
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [maxSpice, setMaxSpice] = useState<number>(3); // 1=mild, 2=medium, 3=hot
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = (activeCategory === 'all'
    ? menuItems
    : menuItems.filter(i => i.category === activeCategory)
  ).filter(i => i.spiceLevel <= maxSpice);

  return (
    <div className="min-h-screen bg-rice font-sans">
      {/* Header (Asymmetric) */}
      <div className="bg-charcoal pt-32 pb-24 px-6 md:px-16 lg:px-24 relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
        <div className="absolute top-0 right-0 font-serif text-[20rem] text-rice/[0.02] select-none pointer-events-none leading-none">
          ম
        </div>
        <div className="relative z-10 md:w-1/2">
          <p className="font-sans text-xs tracking-[0.4em] uppercase text-mustard-500 font-bold mb-6 flex items-center gap-4">
            <span className="w-12 h-[1px] bg-mustard-500/30" />
            Seasonal Selection
          </p>
          <h1 className="font-serif text-6xl md:text-8xl text-rice leading-none tracking-tighter mb-8">Our <span className="italic text-rice/40">Menu</span></h1>
          <p className="font-sans text-rice/50 max-w-sm text-lg leading-relaxed border-l border-rice/10 pl-8">
            Generations of Bengali tradition, slow-cooked every morning and served fresh at your table.
          </p>
        </div>
        <div className="md:w-1/2 relative">
          <div className="aspect-video w-full overflow-hidden shadow-2xl rotate-2 grayscale-[30%]">
             <img src="https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Cooking" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col md:flex-row gap-20">
        {/* Sticky Vertical Navigation (Editorial) */}
        <div className="md:w-48 flex-shrink-0 relative">
          <div className="sticky top-20 md:top-24 z-20 space-y-8 bg-rice/95 backdrop-blur-sm md:bg-transparent py-4 md:py-0">
            <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-charcoal/30 font-bold mb-6 md:mb-10">Categories</p>
            <div className="flex md:flex-col gap-6 overflow-x-auto no-scrollbar pb-2 md:pb-0">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex flex-col items-start gap-1 group transition-all ${
                    activeCategory === cat.id ? 'translate-x-2' : ''
                  }`}
                >
                  <span className={`font-serif text-2xl transition-colors ${
                    activeCategory === cat.id ? 'text-terracotta-800' : 'text-charcoal/40 group-hover:text-charcoal'
                  }`}>
                    {cat.label}
                  </span>
                  <span className={`font-sans text-[9px] tracking-widest uppercase transition-colors ${
                    activeCategory === cat.id ? 'text-terracotta-800/60' : 'text-charcoal/20 group-hover:text-charcoal/40'
                  }`}>
                    {cat.bengali}
                  </span>
                </button>
              ))}
            </div>

            {/* Spice Level Filter */}
            <div className="md:mt-12 pt-6 md:pt-10 border-t border-charcoal/10">
              <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-charcoal/30 font-bold mb-4">Spice Level</p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => setMaxSpice(3)}
                  className={`font-sans text-xs text-left ${maxSpice === 3 ? 'text-terracotta-800' : 'text-charcoal/40'}`}
                >
                  All Heat <span className="inline-flex gap-1">🔥🔥🔥</span>
                </button>
                <button
                  onClick={() => setMaxSpice(2)}
                  className={`font-sans text-xs text-left ${maxSpice === 2 ? 'text-terracotta-800' : 'text-charcoal/40'}`}
                >
                  Mild & Medium
                </button>
                <button
                  onClick={() => setMaxSpice(1)}
                  className={`font-sans text-xs text-left ${maxSpice === 1 ? 'text-terracotta-800' : 'text-charcoal/40'}`}
                >
                  Mild Only
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Rhythmic Grid */}
        <div className="flex-1">
          <div className="mb-8 flex justify-between items-center">
            <p className="font-sans text-[10px] tracking-widest uppercase text-charcoal/30">
              {filtered.length} {filtered.length === 1 ? 'item' : 'items'} found
            </p>
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="md:hidden font-sans text-xs tracking-widest uppercase text-charcoal/50 border border-charcoal/10 px-4 py-2"
            >
              <Filter size={14} className="inline mr-1" />
              Filters
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-24">
            {filtered.map((item, idx) => (
              <MenuCard key={item.id} item={item} index={idx} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-40 border-t border-charcoal/5">
              <p className="font-serif text-3xl mb-4 text-charcoal/40 italic">Temporarily Unavailable</p>
              <p className="font-sans text-xs tracking-widest uppercase text-charcoal/30">Our menu changes with the morning market.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
