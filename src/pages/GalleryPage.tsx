import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryItems = [
  {
    src: 'https://images.pexels.com/photos/3926133/pexels-photo-3926133.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Shorshe Ilish',
    span: 'col-span-2 row-span-2 md:rotate-1',
    category: 'Main Dish',
    description: 'Hilsa in mustard-poppy gravy — the crown jewel of Bengali cuisine.',
  },
  {
    src: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Kosha Mangsho',
    span: 'md:-rotate-2 md:mt-12',
    category: 'Main Dish',
    description: 'Slow-cooked mutton in caramelised onion-ginger gravy.',
  },
  {
    src: 'https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Alu Posto',
    span: 'md:rotate-3',
    category: 'Vegetarian',
    description: 'Potatoes in creamy poppy seed paste.',
  },
  {
    src: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Luchi & Dal',
    span: 'md:-mt-12 md:-rotate-1',
    category: 'Breakfast',
    description: 'Fluffy deep-fried flatbreads with aromatic chana dal.',
  },
  {
    src: 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Chingri Malaikari',
    span: 'md:rotate-2',
    category: 'Main Dish',
    description: 'Prawns in silky coconut milk gravy.',
  },
  {
    src: 'https://images.pexels.com/photos/2741458/pexels-photo-2741458.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Macher Jhol',
    span: 'col-span-2 md:-rotate-1',
    category: 'Main Dish',
    description: 'Light fish curry with potato and turmeric.',
  },
  {
    src: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Singara',
    span: 'md:rotate-2 md:mt-8',
    category: 'Snack',
    description: 'Crispy Bengali samosa with spiced filling.',
  },
  {
    src: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Mishti Doi',
    span: 'md:-rotate-3',
    category: 'Dessert',
    description: 'Sweet baked yogurt set in earthen pots.',
  },
  {
    src: 'https://images.pexels.com/photos/4117545/pexels-photo-4117545.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Mochar Ghonto',
    span: 'md:rotate-1',
    category: 'Vegetarian',
    description: 'Banana blossom cooked with coconut and spices.',
  },
  {
    src: 'https://images.pexels.com/photos/4110255/pexels-photo-4110255.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Begun Posto',
    span: 'md:-rotate-2 md:-mt-8',
    category: 'Vegetarian',
    description: 'Roasted eggplant in mustard paste.',
  },
  {
    src: 'https://images.pexels.com/photos/8697547/pexels-photo-8697547.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Rosogolla',
    span: 'md:rotate-3',
    category: 'Dessert',
    description: 'Soft spongy chhena balls in sugar syrup.',
  },
  {
    src: 'https://images.pexels.com/photos/1028637/pexels-photo-1028637.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Aam Panna',
    span: 'md:-rotate-1',
    category: 'Beverage',
    description: 'Raw mango cooler with roasted spices.',
  },
];

interface LightboxProps {
  item: typeof galleryItems[0];
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

function Lightbox({ item, onClose, onNext, onPrev }: LightboxProps) {
  return (
    <div
      className="fixed inset-0 z-[100] bg-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl max-h-[90vh] w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.src}
          alt={item.caption}
          className="w-full h-full object-contain rounded-lg shadow-2xl"
        />
        <div className="absolute top-6 right-6 flex gap-2">
          <button
            onClick={onClose}
            className="w-10 h-10 bg-rice/10 hover:bg-rice/20 text-rice rounded-full flex items-center justify-center transition-all"
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>
        </div>
        <button
          onClick={onPrev}
          className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-rice/10 hover:bg-rice/20 text-rice rounded-full flex items-center justify-center transition-all"
          aria-label="Previous"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={onNext}
          className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-rice/10 hover:bg-rice/20 text-rice rounded-full flex items-center justify-center transition-all"
          aria-label="Next"
        >
          <ChevronRight size={20} />
        </button>

        {/* Caption Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/90 to-transparent p-8 pt-16">
          <h3 className="font-serif text-3xl text-rice mb-2">{item.caption}</h3>
          <p className="font-sans text-sm text-rice/60">{item.category} • {item.description}</p>
        </div>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'unset';
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, currentIndex]);

  return (
    <div className="min-h-screen bg-rice font-sans">
      {/* Header */}
      <div className="bg-charcoal pt-32 pb-24 px-6 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 font-serif text-[20rem] text-rice/[0.02] select-none pointer-events-none leading-none">
          গ
        </div>
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/2741458/pexels-photo-2741458.jpeg?auto=compress&cs=tinysrgb&w=800')`,
          }}
        />
        <div className="relative">
          <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-mustard-500 font-bold mb-6">Visual Anthology</p>
          <h1 className="font-serif text-6xl md:text-8xl text-rice leading-none tracking-tighter mb-8">The <span className="italic text-rice/40">Chronicle</span></h1>
          <p className="font-sans text-rice/50 max-w-lg mx-auto text-lg leading-relaxed border-t border-rice/10 pt-8">
            A visual essay of our morning rituals — from the crackling of panchforon to the final garnish.
          </p>
        </div>
      </div>

      {/* Rhythmic Masonry Grid */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[250px] md:auto-rows-[300px] gap-8 md:gap-12">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden shadow-2xl transition-all duration-700 cursor-zoom-in ${item.span}`}
              onClick={() => openLightbox(i)}
            >
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-transparent transition-all duration-500" />

              {/* Minimal Caption */}
              <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <p className="font-serif text-2xl text-rice drop-shadow-lg italic">{item.caption}</p>
                <div className="w-8 h-[1px] bg-mustard-500 mt-2" />
              </div>

              {/* Vertical Label */}
              <div className="absolute bottom-6 right-6 opacity-20 group-hover:opacity-100 transition-opacity duration-500 rotate-90 origin-bottom-right">
                <span className="font-sans text-[8px] tracking-[0.4em] uppercase text-rice font-bold">PANCHOFORON DIARY</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Quote Strip */}
      <div className="bg-charcoal py-32 text-center px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[30rem] text-rice/[0.02] select-none pointer-events-none">
          "
        </div>
        <blockquote className="font-serif text-4xl sm:text-6xl text-rice max-w-3xl mx-auto leading-tight mb-12 relative z-10 italic">
          "Food is memory. Every dish we make carries a piece of Bengal with it."
        </blockquote>
        <div className="flex flex-col items-center relative z-10">
          <div className="w-12 h-[1px] bg-mustard-500 mb-6" />
          <p className="font-sans text-rice/40 text-[10px] tracking-[0.5em] uppercase font-bold">— The Kitchen Archive</p>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          item={galleryItems[currentIndex]}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}
    </div>
  );
}
