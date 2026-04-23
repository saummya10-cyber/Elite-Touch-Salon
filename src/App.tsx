/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Star, Instagram, Phone, MessageCircle, ChevronDown } from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // We only track scrolling for the navbar styling in mobile view, or if they scroll the center column.
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-bg-dark text-text-light font-sans min-h-screen w-full flex flex-col overflow-hidden selection:bg-gold selection:text-white">
      {/* NAVBAR */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 lg:absolute lg:top-0 ${scrolled ? 'glass py-3' : 'bg-transparent py-5 lg:py-6'}`}>
        <div className="max-w-[1600px] mx-auto px-6 lg:px-10 flex justify-between items-center">
          <div className="text-xl font-serif tracking-widest uppercase font-semibold text-gold">Elite Touch</div>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-12">
            <a href="#about" className="text-[12px] uppercase tracking-[2px] font-light hover:text-gold transition-colors">About</a>
            <a href="#services" className="text-[12px] uppercase tracking-[2px] font-light hover:text-gold transition-colors">Services</a>
            <a href="#gallery" className="text-[12px] uppercase tracking-[2px] font-light hover:text-gold transition-colors">Gallery</a>
            <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="px-6 py-2 border border-gold/40 text-gold text-[12px] uppercase tracking-[2px] hover:bg-gold hover:text-bg-dark transition-all duration-300">
              Book Appointment
            </a>
          </div>

          {/* Mobile Nav Toggle */}
          <button className="lg:hidden text-gold" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-bg-dark flex flex-col items-center justify-center space-y-8 lg:hidden pt-20 glass">
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-lg uppercase tracking-[3px] font-light hover:text-gold">About</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg uppercase tracking-[3px] font-light hover:text-gold">Services</a>
          <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="text-lg uppercase tracking-[3px] font-light hover:text-gold">Gallery</a>
          <a href="https://wa.me/91XXXXXXXXXX" className="px-8 py-3 border border-gold text-gold uppercase tracking-[2px] hover:bg-gold hover:text-bg-dark transition-all duration-300 mt-4">Book Now</a>
        </div>
      )}

      {/* MAIN VIEWPORT GRID */}
      <main className="flex-1 flex flex-col lg:grid lg:grid-cols-[360px_1fr_340px] xl:grid-cols-[400px_1fr_400px] lg:h-screen w-full pt-[70px] lg:pt-[80px]">

        {/* LEFT COLUMN: About & Pain Points */}
        <section className="lg:overflow-y-auto lg:border-r border-gold/10 order-2 lg:order-1 scroll-smooth">
          
          {/* ABOUT SECTION */}
          <div id="about" className="p-8 lg:p-12 relative">
            <h4 className="text-[11px] uppercase tracking-[3px] text-gold mb-6 font-light">The Salon</h4>
            <h2 className="font-serif text-3xl lg:text-4xl leading-tight mb-8">Refined Artistry <br/><span className="italic text-gold-light">for the Discerning Client</span></h2>
            
            <div className="space-y-6 text-sm text-text-muted font-light leading-relaxed">
              <p>
                Located in the heart of Pradhan Nagar, Elite Touch Salon is a sanctuary of sophistication. We believe that true luxury lies in the details—the precision of a cut, the dimension of custom color, and the serenity of our environment.
              </p>
              <p>
                Our master stylists bring international training to Siliguri, ensuring every transformation isn't just seen, but deeply felt. We don't just change hair; we elevate confidence.
              </p>
            </div>
            
            {/* Signature Image or Decoration */}
            <div className="mt-12 opacity-80 mix-blend-luminosity overflow-hidden aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=1000&auto=format&fit=crop" alt="Salon Interior" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>

          {/* PAIN POINTS SECTION (Cream Background) */}
          <div className="bg-bg-cream text-text-dark p-8 lg:p-12">
            <h4 className="text-[11px] uppercase tracking-[3px] text-gold mb-8 font-semibold">Why Choose Us</h4>
            
            <div className="grid grid-cols-1 gap-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-gold flex items-center justify-center text-gold shrink-0">01</div>
                <div>
                  <h3 className="font-serif text-xl mb-2 font-semibold">Tired of Inconsistencies?</h3>
                  <p className="text-sm text-text-body leading-relaxed">Our standardized luxury protocols guarantee a masterpiece, every single visit, by every stylist.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold text-white flex items-center justify-center shrink-0">02</div>
                <div>
                  <h3 className="font-serif text-xl mb-2 font-semibold">Damaged Hair Recovery</h3>
                  <p className="text-sm text-text-body leading-relaxed">We use exclusive Olaplex and Kerastase rituals to restore integrity to compromised hair from the inside out.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 border border-gold flex items-center justify-center text-gold shrink-0">03</div>
                <div>
                  <h3 className="font-serif text-xl mb-2 font-semibold">Lacking Personalization?</h3>
                  <p className="text-sm text-text-body leading-relaxed">Every service begins with a 15-minute facial geometry and lifestyle consultation. Pure bespoke design.</p>
                </div>
              </div>
            </div>
            
            <a href="#services" className="mt-10 inline-flex items-center gap-2 text-sm uppercase tracking-[2px] font-medium text-gold hover:text-text-dark transition-colors group">
              Explore Our Solutions <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* TESTIMONIALS (Cream Background continued) */}
          <div className="bg-bg-cream text-text-dark p-8 lg:p-12 border-t border-[#e0d6cb]">
             <h4 className="text-[11px] uppercase tracking-[3px] text-gold mb-8 font-semibold">Client Words</h4>
             
             <div className="space-y-8">
               <div className="bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-l-2 border-gold relative">
                  <div className="flex gap-1 mb-4 text-gold"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
                  <p className="font-serif text-lg italic leading-relaxed mb-4">"The only salon in Pradhan Nagar I trust. Their balayage technique is unmatched. The atmosphere feels like a private retreat."</p>
                  <div className="text-[11px] uppercase tracking-[1px] font-semibold text-text-body">— Riya Sharma</div>
               </div>

               <div className="bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-l-2 border-gold relative">
                  <div className="flex gap-1 mb-4 text-gold"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
                  <p className="font-serif text-lg italic leading-relaxed mb-4">"Absolutely transformative experience. They understood my hair better than I did. Highly recommend the keratin treatment."</p>
                  <div className="text-[11px] uppercase tracking-[1px] font-semibold text-text-body">— Priyanka Das</div>
               </div>
             </div>
          </div>
        </section>

        {/* CENTER COLUMN: Hero & Marquee */}
        <section className="lg:overflow-hidden relative order-1 lg:order-2 min-h-[70vh] lg:min-h-0 flex flex-col justify-end lg:justify-between bg-[url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1500&auto=format&fit=crop')] bg-cover bg-center">
          {/* Dark Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/80 to-bg-dark/40 z-0"></div>

          {/* Large Watermark */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 font-serif text-[180px] lg:text-[240px] tracking-tighter leading-none watermark">
            ELITE
          </div>

           {/* Oval Monogram */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 z-10 w-16 h-24 border border-gold/30 rounded-full flex items-center justify-center hidden lg:flex">
             <span className="font-serif text-xl text-gold-light italic">ET</span>
          </div>

          <div className="relative z-10 p-8 lg:p-14 text-center pb-24 lg:pb-32 mt-auto">
            <h4 className="text-[12px] uppercase tracking-[4px] text-gold mb-6 font-light">Pradhan Nagar, Siliguri</h4>
            <h1 className="font-serif text-5xl lg:text-7xl mb-6 font-light leading-[1.1]"><span className="italic block mb-2 text-gold-light">Elevating</span> the Art of Hair</h1>
            <p className="text-sm lg:text-base text-gray-300 font-light max-w-md mx-auto mb-10 tracking-wide">
              Bespoke styling, luxury treatments, and a commitment to perfection. Experience the pinnacle of salon culture.
            </p>
            <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-bg-dark text-sm uppercase tracking-[2px] font-medium hover:bg-gold transition-colors group">
              Discover Our Vision <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-16 left-1/2 z-10 text-gold-light animate-bounce-slow hidden lg:block">
            <ChevronDown size={24} strokeWidth={1} />
          </div>

          {/* Marquee Strip */}
          <div className="absolute bottom-0 left-0 w-full bg-gold py-3 overflow-hidden z-20 border-y border-gold/50 shadow-lg">
             <div className="whitespace-nowrap flex text-bg-dark font-serif font-semibold text-sm uppercase tracking-[2px]">
               <div className="animate-marquee flex pl-4">
                 <span>PREMIUM HAIR CARE</span> <span className="mx-6">✦</span>
                 <span>BESPOKE STYLING</span> <span className="mx-6">✦</span>
                 <span>BRIDAL MAKEUP</span> <span className="mx-6">✦</span>
                 <span>LUXURY TREATMENTS</span> <span className="mx-6">✦</span>
                 <span>SILIGURI'S FINEST</span> <span className="mx-6">✦</span>
                 <span>PREMIUM HAIR CARE</span> <span className="mx-6">✦</span>
                 <span>BESPOKE STYLING</span> <span className="mx-6">✦</span>
                 <span>BRIDAL MAKEUP</span> <span className="mx-6">✦</span>
                 <span>LUXURY TREATMENTS</span> <span className="mx-6">✦</span>
                 <span>SILIGURI'S FINEST</span> <span className="mx-6">✦</span>
               </div>
             </div>
          </div>
        </section>

        {/* RIGHT COLUMN: Gallery, Services & Footer/CTA */}
        <section className="lg:overflow-y-auto lg:border-l border-gold/10 order-3 lg:order-3 scroll-smooth">
          
          {/* GALLERY SECTION */}
          <div id="gallery" className="p-8 lg:p-12 border-b border-gold/10">
            <div className="flex justify-between items-end mb-8">
               <h4 className="text-[11px] uppercase tracking-[3px] text-gold font-light">Featured Works</h4>
               <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-text-muted hover:text-gold transition-colors"><Instagram size={18} /></a>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] bg-gray-800 overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=600&auto=format&fit=crop" alt="Hair transformation 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0" />
              </div>
              <div className="aspect-[4/5] bg-gray-800 overflow-hidden group translate-y-4">
                 <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=600&auto=format&fit=crop" alt="Hair transformation 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0" />
              </div>
              <div className="aspect-[4/5] bg-gray-800 overflow-hidden group">
                 <img src="https://images.unsplash.com/photo-1600948836101-f9ff09db2156?q=80&w=600&auto=format&fit=crop" alt="Hair transformation 3" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0" />
              </div>
              <div className="aspect-[4/5] bg-gray-800 overflow-hidden group translate-y-4">
                 <img src="https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=600&auto=format&fit=crop" alt="Hair transformation 4" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0" />
              </div>
            </div>
          </div>

          {/* SERVICES MENU SECTION */}
          <div id="services" className="p-8 lg:p-12 pb-16">
            <h4 className="text-[11px] uppercase tracking-[3px] text-gold mb-8 font-light">Popular Services</h4>
            
            <div className="space-y-6">
              <div className="group cursor-pointer">
                <div className="flex justify-between items-baseline mb-2 border-b border-gold/10 pb-4 group-hover:border-gold/40 transition-colors">
                   <h3 className="font-serif text-xl tracking-wide group-hover:text-gold transition-colors">Signature Balayage</h3>
                   <span className="text-xs uppercase tracking-[2px] text-text-muted">From ₹4500</span>
                </div>
                <p className="text-xs text-text-muted font-light h-0 overflow-hidden group-hover:h-auto group-hover:mt-2 transition-all">Custom hand-painted highlights tailored to your facial structure and skin tone.</p>
              </div>

              <div className="group cursor-pointer">
                <div className="flex justify-between items-baseline mb-2 border-b border-gold/10 pb-4 group-hover:border-gold/40 transition-colors">
                   <h3 className="font-serif text-xl tracking-wide group-hover:text-gold transition-colors">Kerastase Fusio-Dose</h3>
                   <span className="text-xs uppercase tracking-[2px] text-text-muted">From ₹2500</span>
                </div>
                <p className="text-xs text-text-muted font-light h-0 overflow-hidden group-hover:h-auto group-hover:mt-2 transition-all">Instant transformation hair ritual customized by your stylist at the backwash.</p>
              </div>

              <div className="group cursor-pointer">
                <div className="flex justify-between items-baseline mb-2 border-b border-gold/10 pb-4 group-hover:border-gold/40 transition-colors">
                   <h3 className="font-serif text-xl tracking-wide group-hover:text-gold transition-colors">Bespoke Haircut</h3>
                   <span className="text-xs uppercase tracking-[2px] text-text-muted">From ₹1200</span>
                </div>
                <p className="text-xs text-text-muted font-light h-0 overflow-hidden group-hover:h-auto group-hover:mt-2 transition-all">Includes consultation, wash, precision cut, and signature blowout styling.</p>
              </div>

               <div className="group cursor-pointer">
                <div className="flex justify-between items-baseline mb-2 border-b border-gold/10 pb-4 group-hover:border-gold/40 transition-colors">
                   <h3 className="font-serif text-xl tracking-wide group-hover:text-gold transition-colors">Bridal Makeover</h3>
                   <span className="text-xs uppercase tracking-[2px] text-text-muted">On Consult</span>
                </div>
                <p className="text-xs text-text-muted font-light h-0 overflow-hidden group-hover:h-auto group-hover:mt-2 transition-all">Complete luxury bridal styling, HD makeup, and pre-wedding consultation sessions.</p>
              </div>
            </div>

            <a href="https://wa.me/91XXXXXXXXXX" className="mt-8 block text-center border border-gold/30 text-gold text-xs uppercase tracking-[2px] py-4 hover:bg-gold hover:text-bg-dark transition-colors">
              View Full Menu
            </a>
          </div>

          {/* CONTACT / CTA FOOTER */}
          <div className="p-8 lg:p-12 bg-[#12100e] text-center border-t border-gold/20">
             <div className="w-10 h-10 border border-gold/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="font-serif text-[#c9a882] italic">ET</span>
             </div>
             
             <h2 className="font-serif text-3xl mb-4 font-light">Secure Your<br/><span className="italic text-gold">Appointment</span></h2>
             <p className="text-sm font-light text-text-muted mb-8 max-w-[250px] mx-auto">We operate primarily by appointment to ensure undivided attention.</p>
             
             <div className="flex flex-col gap-4">
               <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 bg-white text-bg-dark font-medium uppercase tracking-[2px] text-[11px] py-4 hover:bg-gold transition-colors">
                 <MessageCircle size={16} /> WhatsApp Us
               </a>
               <a href="tel:+91XXXXXXXXXX" className="flex items-center justify-center gap-3 border border-gold/30 text-gold font-medium uppercase tracking-[2px] text-[11px] py-4 hover:bg-gold hover:text-bg-dark transition-colors">
                 <Phone size={16} /> Call Salon
               </a>
             </div>

             <div className="mt-12 text-[10px] uppercase text-text-muted tracking-[1px] pt-8 border-t border-white/5 flex flex-col gap-2">
                 <span>&copy; {new Date().getFullYear()} Elite Touch Salon</span>
                 <span>Pradhan Nagar, Siliguri</span>
             </div>
          </div>
        </section>

      </main>
    </div>
  );
}
