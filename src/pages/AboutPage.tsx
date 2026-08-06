import { ShieldCheck, Award, Heart, Users, Calendar, MapPin } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  joinDate: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Ananya Bhattacharya',
    role: 'Founder & Head Chef',
    bio: 'Trained at the Culinary Institute of India. 15+ years perfecting the art of Bengali home cooking.',
    image: 'https://images.pexels.com/photos/3926133/pexels-photo-3926133.jpeg?auto=compress&cs=tinysrgb&w=400',
    joinDate: '2024',
  },
  {
    name: 'Jhinuk Chaudhuri',
    role: 'Operations Manager',
    bio: 'Former logistics lead at Zomato. Runs our delivery network across North Kolkata.',
    image: 'https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=400',
    joinDate: '2025',
  },
  {
    name: 'Kakali Ganguly',
    role: 'Customer Relations',
    bio: 'Community organizer turned food liaison. Knows every customer by name and their usual order.',
    image: 'https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=400',
    joinDate: '2025',
  },
];

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

const timeline: TimelineItem[] = [
  {
    year: '2024',
    title: 'The Spark',
    description: 'Ananya began cooking for neighbors during lockdown, serving 12 meals a day from her home kitchen in North Kolkata.',
  },
  {
    year: '2024',
    title: 'First Regulars',
    description: 'A core group of 30 customers subscribed to daily tiffin service, requesting delivery to Salt Lake and New Town.',
  },
  {
    year: '2025',
    title: 'Panchforon Launched',
    description: 'Registered as a proper food business with FSSAI. Expanded to 100 daily meals across 5 neighborhoods.',
  },
  {
    year: '2025',
    title: 'The Team Grows',
    description: 'Jhinuk and Kakali joined. Delivery network now spans Bidhannagar, Lake Town, and Konnagar.',
  },
  {
    year: '2026',
    title: 'What’s Next',
    description: 'Expanding to South Kolkata. Exploring cloud-kitchen model for weekend specials.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-rice font-sans">
      {/* Hero (Asymmetric) */}
      <div className="bg-charcoal pt-40 pb-24 px-6 md:px-16 lg:px-24 relative overflow-hidden flex flex-col md:flex-row items-center gap-16">
        <div className="absolute top-0 left-0 font-serif text-[25rem] text-rice/[0.02] select-none pointer-events-none leading-none">
          আ
        </div>
        <div className="relative z-10 md:w-3/5">
          <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-mustard-500 font-bold mb-8">Our Legacy</p>
          <h1 className="font-serif text-7xl md:text-9xl text-rice leading-[0.85] tracking-tighter mb-10">Beyond the <br /><span className="italic text-rice/40">Kitchen.</span></h1>
          <p className="font-sans text-rice/60 text-xl leading-relaxed max-w-lg border-l border-rice/10 pl-10 italic">
            Born from a grandmother's kitchen in North Kolkata, Panchforon is our love letter to authentic Bengali cooking.
          </p>
        </div>
        <div className="md:w-2/5 relative">
          <div className="aspect-[3/4] w-full overflow-hidden shadow-2xl md:-rotate-3 border-8 border-rice/5">
            <img src="https://images.pexels.com/photos/3926133/pexels-photo-3926133.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Legacy" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Story (Staggered Sections) */}
      <section className="max-w-6xl mx-auto px-6 py-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute -top-12 -left-12 font-serif text-[15rem] text-charcoal/[0.03] select-none pointer-events-none">
              19
            </div>
            <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-terracotta-800 font-bold mb-6">The Genesis</p>
            <h2 className="font-serif text-5xl text-charcoal leading-tight mb-10 tracking-tight">
              From Shyambazar to the <span className="italic text-charcoal/50">Modern Table.</span>
            </h2>
            <div className="space-y-6 font-sans text-base text-charcoal/70 leading-relaxed border-l border-charcoal/10 pl-10">
              <p>
                Panchforon started with a simple idea: what if the best Bengali food you ever had — the kind your grandmother made — could reach you every single day?
              </p>
              <p>
                Every dish was a ritual — the turmeric measured by feel, the mustard oil heated until it smokes, the fish marinated overnight in earthen pots.
              </p>
              <p className="font-serif text-xl italic text-charcoal py-4">
                Today, those same rituals power our kitchen. We don't cut corners. We cook like someone's watching — because someone always is. You.
              </p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative aspect-square overflow-hidden shadow-2xl rotate-2">
              <img
                src="https://images.pexels.com/photos/4117545/pexels-photo-4117545.jpeg?auto=compress&cs=tinysrgb&w=700"
                alt="Bengali kitchen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline (Vertical Storytelling) */}
      <section className="py-40 bg-charcoal/30 relative">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-24">
            <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-mustard-500 font-bold mb-6">Our Journey</p>
            <h2 className="font-serif text-5xl md:text-7xl text-charcoal leading-[0.9] tracking-tighter">
              The <span className="italic text-charcoal/50">Chronology</span>
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-10 md:left-1/2 top-0 bottom-0 w-[1px] bg-charcoal/20 -translate-x-1/2 md:translate-x-0" />

            <div className="space-y-16">
              {timeline.map((item, idx) => (
                <div key={idx} className="relative flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16">
                  <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:text-right' : 'md:order-2'}`}>
                    <span className="inline-block font-serif text-4xl text-mustard-500 mb-2">{item.year}</span>
                    <h3 className="font-serif text-2xl text-charcoal mb-2">{item.title}</h3>
                    <p className="font-sans text-sm text-charcoal/60 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="absolute left-10 md:left-1/2 w-6 h-6 bg-mustard-500 rounded-full -translate-x-1/2 md:translate-x-0 border-4 border-rice z-10 flex items-center justify-center">
                    <Calendar size={12} className="text-charcoal" />
                  </div>
                  <div className="md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy (Contrast Strip) */}
      <section className="bg-charcoal py-40 text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
           <div className="grid grid-cols-6 h-full">
              {[...Array(6)].map((_, i) => <div key={i} className="border-r border-rice/20 h-full" />)}
           </div>
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-mustard-500 font-bold mb-10">The Philosophy</p>
          <h2 className="font-serif text-5xl md:text-7xl text-rice leading-[0.9] tracking-tighter mb-12">
            "Authenticity is not a <span className="italic text-rice/40">recipe,</span> it is a standard of <span className="italic text-rice/40">patience.</span>"
          </h2>
          <div className="w-16 h-[1px] bg-mustard-500 mx-auto" />
        </div>
      </section>

      {/* Team Showcase */}
      <section className="py-40 max-w-6xl mx-auto px-6">
        <div className="text-center mb-24">
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-terracotta-800 font-bold mb-6">The People</p>
          <h2 className="font-serif text-5xl md:text-7xl text-charcoal leading-[0.9] tracking-tight">
            Meet the <span className="italic text-charcoal/50">Kitchen</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {teamMembers.map((member, idx) => (
            <div key={member.name} className="text-center group">
              <div className="relative w-48 h-48 mx-auto mb-8 overflow-hidden rounded-full shadow-2xl border-4 border-rice">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
              </div>
              <h3 className="font-serif text-2xl text-charcoal mb-2">{member.name}</h3>
              <p className="font-sans text-xs tracking-widest uppercase text-terracotta-700 font-bold mb-4">{member.role}</p>
              <p className="font-sans text-sm text-charcoal/50 leading-relaxed mb-4">{member.bio}</p>
              <p className="font-sans text-[10px] text-charcoal/30 uppercase tracking-wider">Joined: {member.joinDate}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Hygiene Standards (Rhythmic Layout) */}
      <section className="py-40 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="relative">
             <div className="aspect-[4/3] overflow-hidden shadow-2xl -rotate-2">
                <img
                  src="https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=700"
                  alt="Clean kitchen"
                  className="w-full h-full object-cover grayscale-[20%]"
                />
             </div>
             <div className="absolute -bottom-10 -right-10 bg-rice p-8 shadow-2xl border border-charcoal/5 max-w-xs">
                <p className="font-serif text-lg italic text-charcoal">FSSAI License No: 21325011002348</p>
             </div>
          </div>
          <div className="space-y-16">
            <div>
              <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-terracotta-800 font-bold mb-6">Quality Control</p>
              <h2 className="font-serif text-5xl text-charcoal leading-tight tracking-tight">The Art of <span className="italic text-charcoal/50">Cleanliness.</span></h2>
            </div>
            <div className="grid grid-cols-1 gap-12">
              {[
                { icon: ShieldCheck, label: 'ISO 22000 Standards', sub: 'Certified handling & storage protocols' },
                { icon: Award, label: 'Daily Audits', sub: 'Sanitization before every morning service' },
                { icon: Heart, label: 'Traditional Care', sub: 'We source ingredients from verified local farmers' },
              ].map((item) => (
                <div key={item.label} className="flex gap-8 items-start group">
                  <div className="w-14 h-14 border border-charcoal/10 flex items-center justify-center flex-shrink-0 group-hover:bg-charcoal group-hover:text-rice transition-all duration-500">
                    <item.icon size={24} strokeWidth={1} />
                  </div>
                  <div>
                    <p className="font-serif text-2xl text-charcoal mb-1">{item.label}</p>
                    <p className="font-sans text-sm text-charcoal/40 leading-relaxed">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Editorial Note */}
      <section className="py-40 border-t border-charcoal/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="font-serif text-4xl italic text-charcoal leading-snug">
            "We don't just cook — we build homes through the aroma of panchforon."
          </p>
          <div className="mt-12 flex flex-col items-center">
             <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-charcoal/30 font-bold mb-4 italic">— Ananya Bhattacharya, Founder</p>
             <div className="w-12 h-[1px] bg-charcoal/10" />
          </div>
        </div>
      </section>
    </div>
  );
}
