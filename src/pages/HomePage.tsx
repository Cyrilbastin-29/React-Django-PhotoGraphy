import React from 'react';
import { Photo, Service, Testimonial } from '../types';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { 
  ArrowRight, 
  Sparkles, 
  Calendar, 
  Star, 
  Award, 
  Camera, 
  Heart, 
  ShieldCheck, 
  Eye, 
  CheckCircle2, 
  ChevronRight,
  Clock,
  Compass
} from 'lucide-react';
import { motion } from 'motion/react';

interface HomePageProps {
  photos: Photo[];
  services: Service[];
  testimonials: Testimonial[];
  setActiveTab: (tab: string) => void;
  onSelectPhoto: (photo: Photo) => void;
  favorites?: string[];
  onToggleFavorite: (photoId: string) => void;
  onSelectServiceForBooking?: (service: Service) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  photos,
  services,
  testimonials,
  setActiveTab,
  onSelectPhoto,
  favorites = [],
  onToggleFavorite,
  onSelectServiceForBooking,
}) => {
  const featuredPhotos = photos.filter(p => p.featured).slice(0, 6);

  return (
    <div className="space-y-24 md:space-y-32 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[95vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image with Cinematic Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=90"
            alt="Navi Photography Hero"
            className="w-full h-full object-cover scale-105 animate-pulse-subtle"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-[#08090b]/75 to-[#08090b]/40" />
          <div className="absolute inset-0 bg-radial from-transparent via-[#08090b]/60 to-[#08090b]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs md:text-sm font-semibold tracking-wider uppercase backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Master Photographer • Cyril Bastin A</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black font-cinzel tracking-tight text-white leading-tight"
          >
            Moments Frozen In <br />
            <span className="gold-gradient-text">Pure Timeless Light</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg md:text-xl text-neutral-300 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Fine-art wedding cinematography, soulful portraits, and high-fashion editorial imagery crafted for those who value authenticity, elegance, and emotional depth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => { setActiveTab('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl gold-btn text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-3 shadow-xl"
            >
              <Camera className="w-4 h-4" />
              Explore Gallery
            </button>

            <button
              onClick={() => { setActiveTab('booking'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel hover:bg-neutral-800/80 border border-neutral-700 text-sm font-semibold tracking-wider text-white uppercase flex items-center justify-center gap-3 transition-all"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              Book A Shoot
            </button>
          </motion.div>

          {/* Quick Pillars */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-left border-t border-neutral-800/80 max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 p-3">
              <Award className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white uppercase font-cinzel">28 Global Awards</p>
                <p className="text-[11px] text-neutral-400">Vogue & WPJA Winner</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3">
              <Heart className="w-5 h-5 text-rose-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white uppercase font-cinzel">450+ Weddings</p>
                <p className="text-[11px] text-neutral-400">Worldwide Destinations</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3">
              <Camera className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white uppercase font-cinzel">100% 4K Medium Format</p>
                <p className="text-[11px] text-neutral-400">Hasselblad & Sony G</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <p className="text-xs font-bold text-white uppercase font-cinzel">Guaranteed Delivery</p>
                <p className="text-[11px] text-neutral-400">Cloud Heirlooms & Prints</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT PREVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Photographer Image with layered framing */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden glass-panel border border-amber-500/30 p-2 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85"
                alt="Cyril Bastin A - Navi Photography"
                className="w-full h-[480px] object-cover rounded-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/70 backdrop-blur-md border border-amber-500/20">
                <p className="text-sm font-cinzel font-bold text-white">CYRIL BASTIN A</p>
                <p className="text-xs text-amber-400 font-medium">Founder & Principal Master Photographer</p>
              </div>
            </div>
            {/* Floating Experience Badge */}
            <div className="absolute -top-6 -right-6 hidden sm:flex flex-col items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-neutral-950 font-cinzel font-extrabold shadow-xl border-4 border-[#08090b]">
              <span className="text-2xl leading-none">12+</span>
              <span className="text-[9px] uppercase tracking-wider font-bold">Years Exp</span>
            </div>
          </div>

          {/* Right: Ethos & Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
              <Sparkles className="w-4 h-4" />
              <span>The Artist Behind The Lens</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-cinzel text-white leading-tight">
              We Don't Just Take Photos. <br />
              <span className="gold-gradient-text">We Preserve The Poetry of Your Life.</span>
            </h2>

            <p className="text-base text-neutral-300 leading-relaxed font-light">
              Founded by <strong className="text-white font-medium">Cyril Bastin A</strong>, Navi Photography has grown from an obsessive love for light and raw emotional geometry into an internationally acclaimed studio.
            </p>

            <p className="text-sm text-neutral-400 leading-relaxed">
              Whether shooting high-altitude destination vows in the Swiss Alps, fast-paced fashion lookbooks in Milan, or intimate personal portraits, our philosophy remains unaltered: create cinematic visual heirlooms that still evoke goosebumps half a century from now.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white font-cinzel">Cinematic Color Grading</h4>
                  <p className="text-xs text-neutral-400">Hand-tuned tone curves inspired by 35mm analog film.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-900/60 border border-neutral-800">
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white font-cinzel">Unobtrusive Documentary</h4>
                  <p className="text-xs text-neutral-400">Capturing spontaneous tears, laughter, and genuine soul.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <button
                onClick={() => { setActiveTab('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="px-6 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-2 border border-neutral-700 transition-all"
              >
                <span>Read Full Biography & Gear</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED GALLERY PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
              <Camera className="w-4 h-4" />
              <span>Curated Portfolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-cinzel text-white">
              Featured Photographs
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl">
              A glimpse into our recent wedding celebrations, fine-art portraiture, and high-fashion editorials.
            </p>
          </div>

          <button
            onClick={() => { setActiveTab('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="self-start md:self-auto px-6 py-3 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider flex items-center gap-2"
          >
            <span>View Full Gallery ({photos.length})</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPhotos.map((photo) => {
            const isFav = favorites.includes(photo.id);
            return (
              <motion.div
                key={photo.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800 shadow-xl cursor-pointer"
                onClick={() => onSelectPhoto(photo)}
              >
                {/* Photo Image */}
                <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-950">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  {/* Top Category Badge & Favorite Button */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-amber-500/90 text-black text-[11px] font-bold uppercase tracking-wider">
                      {photo.categoryName}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(photo.id);
                      }}
                      className={`p-2.5 rounded-full backdrop-blur-md transition-all ${
                        isFav
                          ? 'bg-rose-500 text-white'
                          : 'bg-black/60 text-neutral-300 hover:text-rose-400 hover:bg-black/90'
                      }`}
                      title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Bottom Info */}
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold font-cinzel text-white group-hover:text-amber-300 transition-colors">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-neutral-300 line-clamp-1">{photo.description}</p>
                    <div className="flex items-center gap-2 text-[11px] text-amber-400 pt-1 font-medium">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Click to view in 4K Lightbox</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. STATS SECTION (Animated Counters) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <AnimatedCounter end={12} suffix="+" label="Years Experience" />
          <AnimatedCounter end={450} suffix="+" label="Weddings Captured" />
          <AnimatedCounter end={1200} suffix="+" label="Completed Shoots" />
          <AnimatedCounter end={28} suffix="+" label="Global Awards" />
        </div>
      </section>

      {/* 5. SERVICES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
            <Compass className="w-4 h-4" />
            <span>Tailored Collections</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-cinzel text-white">
            Photography Services
          </h2>
          <p className="text-sm md:text-base text-neutral-400">
            Premium bespoke packages structured for weddings, commercial campaigns, and portraits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((service) => (
            <div
              key={service.id}
              className="glass-panel glass-panel-hover rounded-2xl overflow-hidden border border-neutral-800 flex flex-col justify-between"
            >
              <div>
                {/* Service Image */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-bold font-cinzel">
                    From ${service.price.toLocaleString()}
                  </div>
                </div>

                {/* Service Info */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold font-cinzel text-white">{service.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>

                  {/* Feature Bullets */}
                  <ul className="space-y-2 pt-2 border-t border-neutral-800/80">
                    {service.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => {
                    if (onSelectServiceForBooking) {
                      onSelectServiceForBooking(service);
                    } else {
                      setActiveTab('booking');
                    }
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-3 rounded-xl bg-neutral-800 hover:bg-amber-500 hover:text-black text-neutral-200 text-xs font-bold uppercase tracking-wider border border-neutral-700 transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Book This Service
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-10">
          <button
            onClick={() => { setActiveTab('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-8 py-3.5 rounded-xl border border-amber-500/40 hover:bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-wider transition-all"
          >
            View All Services & Detailed Deliverables
          </button>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>Client Praise & Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-cinzel text-white">
            Words From Our Couples & Patrons
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="p-6 rounded-2xl glass-panel border border-neutral-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs italic text-neutral-300 leading-relaxed">
                  "{test.message}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-neutral-800/80">
                <img
                  src={test.image}
                  alt={test.name}
                  className="w-10 h-10 rounded-full object-cover border border-amber-500/30"
                />
                <div>
                  <h4 className="text-xs font-bold text-white font-cinzel">{test.name}</h4>
                  <p className="text-[10px] text-neutral-400">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. CONTACT CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 md:p-16 border border-amber-500/30 text-center bg-gradient-to-br from-neutral-900 via-neutral-950 to-black shadow-2xl">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -top-20 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-cinzel text-white leading-tight">
              Ready to Craft Your <span className="gold-gradient-text">Visual Legacy?</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 font-light">
              Dates for luxury destination weddings and editorial lookbooks book up to 12 months in advance. Contact Cyril Bastin A to secure your shoot.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => { setActiveTab('booking'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Schedule Consultation
              </button>
              <button
                onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel hover:bg-neutral-800 text-xs font-semibold uppercase tracking-wider text-white border border-neutral-700 flex items-center justify-center gap-2"
              >
                Send A Direct Message
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
