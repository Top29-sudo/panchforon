const galleryItems = [
  {
    src: 'https://images.pexels.com/photos/3926133/pexels-photo-3926133.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Shorshe Ilish',
    span: 'col-span-2 row-span-2 md:rotate-1',
  },
  {
    src: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Kosha Mangsho',
    span: 'md:-rotate-2 md:mt-12',
  },
  {
    src: 'https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Alu Posto',
    span: 'md:rotate-3',
  },
  {
    src: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Luchi & Dal',
    span: 'md:-mt-12 md:-rotate-1',
  },
  {
    src: 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Chingri Malaikari',
    span: 'md:rotate-2',
  },
  {
    src: 'https://images.pexels.com/photos/2741458/pexels-photo-2741458.jpeg?auto=compress&cs=tinysrgb&w=800',
    caption: 'Macher Jhol',
    span: 'col-span-2 md:-rotate-1',
  },
  {
    src: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Singara',
    span: 'md:rotate-2 md:mt-8',
  },
  {
    src: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Mishti Doi',
    span: 'md:-rotate-3',
  },
  {
    src: 'https://images.pexels.com/photos/4117545/pexels-photo-4117545.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Mochar Ghonto',
    span: 'md:rotate-1',
  },
  {
    src: 'https://images.pexels.com/photos/4110255/pexels-photo-4110255.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Begun Posto',
    span: 'md:-rotate-2 md:-mt-8',
  },
  {
    src: 'https://images.pexels.com/photos/8697547/pexels-photo-8697547.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Rosogolla',
    span: 'md:rotate-3',
  },
  {
    src: 'https://images.pexels.com/photos/1028637/pexels-photo-1028637.jpeg?auto=compress&cs=tinysrgb&w=600',
    caption: 'Aam Panna',
    span: 'md:-rotate-1',
  },
];

export default function GalleryPage() {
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
              className={`group relative overflow-hidden shadow-2xl transition-all duration-700 ${item.span}`}
            >
              <img
                src={item.src}
                alt={item.caption}
                className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-110 transition-transform duration-1000"
              />
              {/* Subtle Film Grain Overlay handled by global CSS, but adding a specific tint here */}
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
    </div>
  );
}