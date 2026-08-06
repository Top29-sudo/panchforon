import { useState } from 'react';
import { Phone, MessageCircle, MapPin, Send, Users, Mail } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-rice font-sans">
      {/* Editorial Header */}
      <div className="bg-charcoal pt-32 pb-24 px-6 md:px-16 lg:px-24 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="absolute top-0 right-0 font-serif text-[20rem] text-rice/[0.02] select-none pointer-events-none leading-none">
          য
        </div>
        <div className="relative z-10 max-w-2xl">
          <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-mustard-500 font-bold mb-6">Dispatch & Enquiry</p>
          <h1 className="font-serif text-7xl md:text-9xl text-rice leading-none tracking-tighter mb-8">Reach <span className="italic text-rice/40">Out.</span></h1>
          <p className="font-sans text-rice/50 text-xl leading-relaxed border-l border-rice/10 pl-10 max-w-lg">
            For daily orders, bulk enquiries, or to share a memory of your favorite dish — our kitchen is always open to conversation.
          </p>
        </div>

        {/* Decorative Badge */}
        <div className="hidden lg:flex w-48 h-48 border border-rice/10 rounded-full items-center justify-center p-4 relative group">
           <div className="absolute inset-0 border border-mustard-500/20 rounded-full scale-90 group-hover:scale-100 transition-transform duration-1000" />
           <p className="font-serif text-center text-rice/60 text-sm leading-tight italic">"Cooking with Soul, Serving with Love"</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-32 flex flex-col lg:flex-row gap-24">
        {/* Split View: Information (Asymmetric) */}
        <div className="lg:w-2/5 space-y-20">
          <div>
            <h2 className="font-serif text-4xl text-charcoal mb-10 border-b border-charcoal/10 pb-4">Direct Lines</h2>
            <div className="space-y-8">
              {[
                { label: 'Jhinuk Chaudhuri', phone: '+91 98308 80003', icon: Phone },
                { label: 'Kakali Ganguly', phone: '+91 94331 37260', icon: MessageCircle },
                { label: 'Other Inquiries', phone: '+91 00000 00000', icon: Phone },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={`tel:${item.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-6 group"
                >
                  <div className="w-12 h-12 border border-charcoal/10 flex items-center justify-center group-hover:bg-charcoal group-hover:text-rice transition-all duration-500">
                    <item.icon size={20} strokeWidth={1} />
                  </div>
                  <div>
                    <p className="font-sans text-[10px] tracking-widest uppercase text-charcoal/40 font-bold mb-1">{item.label}</p>
                    <p className="font-serif text-xl text-charcoal group-hover:text-terracotta-800 transition-colors">{item.phone}</p>
                  </div>
                </a>
              ))}

              {/* Email Contact */}
              <a href="mailto:order@panchforon.com" className="flex items-center gap-6 group">
                <div className="w-12 h-12 border border-charcoal/10 flex items-center justify-center group-hover:bg-charcoal group-hover:text-rice transition-all duration-500">
                  <Mail size={20} strokeWidth={1} />
                </div>
                <div>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-charcoal/40 font-bold mb-1">Email Us</p>
                  <p className="font-serif text-xl text-charcoal group-hover:text-terracotta-800 transition-colors">order@panchforon.com</p>
                </div>
              </a>
            </div>
          </div>

          <div className="relative">
            <h2 className="font-serif text-4xl text-charcoal mb-10 border-b border-charcoal/10 pb-4">The Atelier</h2>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 border border-charcoal/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={20} strokeWidth={1} />
              </div>
              <div>
                <p className="font-sans text-[10px] tracking-widest uppercase text-charcoal/40 font-bold mb-2">Location</p>
                <p className="font-serif text-xl text-charcoal leading-relaxed">
                  19A, M.L.GARDEN LANE,<br />
                  Rammohan Place, Konnagar,<br />
                  West Bengal 712235
                </p>
              </div>
            </div>
            {/* Staggered Vertical Label */}
            <div className="absolute -right-12 top-0 rotate-90 origin-top-right translate-y-24">
               <span className="font-sans text-[8px] tracking-[0.5em] uppercase text-charcoal/20 font-bold">HOOGHLY DISTRICT</span>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="aspect-[4/3] overflow-hidden shadow-2xl border border-charcoal/10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3686.9316265423396!2d88.3492366!3d22.9493239!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f1f9b5bf6a5c5f%3A0x253b02108b998d47!2sKonnagar%2C%20West%20Bengal%20712235!5m2!1s0x39f1f9b5bf6a5c5f%3A0x253b02108b998d47!8m2!3d22.9493239!4d88.3492366"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Panchforon Kitchen Location"
            />
          </div>
        </div>

        {/* Split View: Form (Modern Editorial) */}
        <div className="lg:w-3/5">
          <div className="bg-charcoal p-12 md:p-20 shadow-2xl relative md:rotate-1">
            <h2 className="font-serif text-5xl text-rice mb-12">Send a <span className="italic text-rice/40">Message</span></h2>

            {sent ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-mustard-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-mustard-500/20">
                  <Send size={32} className="text-mustard-500" />
                </div>
                <h3 className="font-serif text-3xl text-rice mb-4">Message Dispatched</h3>
                <p className="font-sans text-rice/40 text-sm tracking-widest uppercase mb-10">We will respond within the next service hour.</p>
                <button
                  onClick={() => setSent(false)}
                  className="font-sans text-[10px] tracking-[0.3em] uppercase text-mustard-500 border-b border-mustard-500/30 pb-2 hover:text-mustard-400"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                  <div className="flex flex-col gap-4">
                    <label className="font-sans text-[10px] tracking-[0.4em] uppercase text-rice/30 font-bold">Your Identity</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      placeholder="Priya Banerjee"
                      className="bg-transparent border-b border-rice/10 py-4 font-serif text-2xl text-rice placeholder-rice/10 focus:outline-none focus:border-mustard-500 transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-4">
                    <label className="font-sans text-[10px] tracking-[0.4em] uppercase text-rice/30 font-bold">Direct Line</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      placeholder="+91 98308 80003"
                      className="bg-transparent border-b border-rice/10 py-4 font-serif text-2xl text-rice placeholder-rice/10 focus:outline-none focus:border-mustard-500 transition-colors"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <label className="font-sans text-[10px] tracking-[0.4em] uppercase text-rice/30 font-bold">Email (optional)</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="bg-transparent border-b border-rice/10 py-4 font-serif text-2xl text-rice placeholder-rice/10 focus:outline-none focus:border-mustard-500 transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <label className="font-sans text-[10px] tracking-[0.4em] uppercase text-rice/30 font-bold">The Conversation</label>
                  <textarea
                    required
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="I'd like to order daily tiffin for my office..."
                    rows={4}
                    className="bg-transparent border-b border-rice/10 py-4 font-serif text-2xl text-rice placeholder-rice/10 focus:outline-none focus:border-mustard-500 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-mustard-500 text-charcoal font-sans text-[10px] font-bold tracking-[0.5em] uppercase py-6 hover:bg-mustard-400 transition-all flex items-center justify-center gap-4"
                >
                  <Send size={16} />
                  Dispatch Message
                </button>
              </form>
            )}

            {/* Bulk Order Overlay */}
            <div className="mt-20 pt-12 border-t border-rice/10 flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-rice/5 flex items-center justify-center">
                    <Users size={20} className="text-rice/30" />
                  </div>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-rice/50 leading-relaxed">
                    Corporate Catering & <br />Bulk Orders minimum 10.
                  </p>
               </div>
               <a
                 href="https://wa.me/919830880003"
                 className="px-8 py-4 border border-rice/20 font-sans text-[10px] tracking-[0.3em] uppercase text-rice/60 hover:bg-rice hover:text-charcoal transition-all"
               >
                 WhatsApp Enquire
               </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
