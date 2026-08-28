import React from 'react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { 
  Sparkles, 
  Award, 
  Camera, 
  Heart, 
  CheckCircle2, 
  MapPin, 
  ShieldCheck, 
  Cpu, 
  Compass, 
  Layers,
  ArrowRight,
  Flame
} from 'lucide-react';

interface AboutPageProps {
  setActiveTab: (tab: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setActiveTab }) => {
  const timeline = [
    {
      year: '2014',
      title: 'First International Exposure',
      desc: 'Graduated with honors in Fine Arts & Cinematography in Paris. Commenced documentary coverage across Europe.',
    },
    {
      year: '2017',
      title: 'Launch of Navi Photography Studio',
      desc: 'Established flagship creative atelier in New York focusing on luxury destination weddings and editorial lookbooks.',
    },
    {
      year: '2020',
      title: 'Vogue & WPJA Master Honors',
      desc: 'Awarded Top 10 Wedding Photojournalists worldwide. Featured in Harper\'s Bazaar and Vogue Sposa.',
    },
    {
      year: '2023',
      title: 'Medium Format & Global Exhibitions',
      desc: 'Adopted Hasselblad 100MP digital mediums. Solo photographic exhibition "Light & Intimacy" held in London and Tokyo.',
    },
    {
      year: '2026',
      title: 'Global Destination Architecture',
      desc: 'Over 450+ high-profile couples captured across 22 countries with 100% 5-star acclaim.',
    },
  ];

  const gearList = [
    { category: 'Main Cameras', items: 'Hasselblad H6D-100c, Sony A1 Flagship, Leica M11 Rangefinder' },
    { category: 'Master Lenses', items: 'Sony 50mm f/1.2 GM, 85mm f/1.4 GM II, Canon 28-70mm f/2L, Hasselblad HC 100mm f/2.2' },
    { category: 'Lighting & Studio', items: 'Profoto B10X Plus Monolights, Nanlite Pavotubes, Elinchrom Octa 190 Softboxes' },
    { category: 'Post-Production', items: 'EIZO ColorEdge 4K Calibrated Displays, Custom 35mm Analog Film Emulations' },
  ];

  return (
    <div className="pt-28 pb-20 space-y-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* 1. HERO / INTRO */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>The Artist • CYRIL BASTIN A</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-cinzel text-white leading-tight">
            Crafting Visual Heirlooms <br />
            <span className="gold-gradient-text">That Outlive Time.</span>
          </h1>

          <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">
            I believe that photography at its highest expression is not merely documentation—it is a sacred emotional resonance.
          </p>

          <p className="text-sm text-neutral-400 leading-relaxed">
            As the founder and master photographer of <strong>Navi Photography</strong>, my goal on every assignment—from an intimate cliffside vow exchange in Amalfi to an avant-garde fashion lookbook in Milan—is to reveal the poetry hidden within honest, fleeting moments.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs font-medium text-neutral-300">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800">
              <MapPin className="w-3.5 h-3.5 text-amber-400" /> New York • Paris • Worldwide
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800">
              <Award className="w-3.5 h-3.5 text-amber-400" /> 28 International Awards
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800">
              <Heart className="w-3.5 h-3.5 text-rose-400" /> 450+ Love Stories
            </span>
          </div>

          <div className="pt-4">
            <button
              onClick={() => { setActiveTab('booking'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-8 py-3.5 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <span>Work With Cyril Bastin A</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Photo */}
        <div className="lg:col-span-6 relative">
          <div className="relative rounded-3xl overflow-hidden glass-panel border border-amber-500/30 p-3 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85"
              alt="Cyril Bastin A in Studio"
              className="w-full h-[520px] object-cover rounded-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            <div className="absolute bottom-8 left-8 right-8 p-5 rounded-2xl bg-black/80 backdrop-blur-xl border border-amber-500/20 flex items-center justify-between">
              <div>
                <p className="text-base font-cinzel font-bold text-white">Cyril Bastin A</p>
                <p className="text-xs text-amber-400">Founder & Director of Photography</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Camera className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS */}
      <section>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <AnimatedCounter end={12} suffix="+" label="Years Of Mastery" />
          <AnimatedCounter end={450} suffix="+" label="Weddings Documented" />
          <AnimatedCounter end={1200} suffix="+" label="Commercial Shoots" />
          <AnimatedCounter end={22} suffix=" Countries" label="Destination Reach" />
        </div>
      </section>

      {/* 3. EXPERIENCE TIMELINE */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
            <Compass className="w-4 h-4" />
            <span>Milestones & Growth</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-cinzel text-white">
            The Photographic Journey
          </h2>
        </div>

        <div className="relative border-l border-amber-500/20 ml-4 md:ml-32 space-y-10 py-4">
          {timeline.map((item, index) => (
            <div key={index} className="relative pl-8 md:pl-12 group">
              {/* Bullet */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-neutral-900 border-2 border-amber-400 group-hover:bg-amber-400 group-hover:scale-125 transition-all shadow-[0_0_10px_rgba(212,175,55,0.4)]" />
              
              <div className="glass-panel p-6 rounded-2xl border border-neutral-800 group-hover:border-amber-500/40 transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold font-cinzel px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {item.year}
                  </span>
                  <h3 className="text-lg font-bold font-cinzel text-white group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. GEAR & TECHNICAL MASTERY */}
      <section className="glass-panel rounded-3xl p-8 sm:p-12 border border-neutral-800 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
              <Cpu className="w-4 h-4" />
              <span>Studio Infrastructure</span>
            </div>
            <h2 className="text-3xl font-bold font-cinzel text-white">
              Professional Gear & Calibrated Mastery
            </h2>
          </div>
          <p className="text-xs text-neutral-400 max-w-md">
            We shoot exclusively on flagship medium-format sensors and ultra-fast prime optics to achieve unrivaled dynamic range and creamy background bokeh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gearList.map((gear, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800/80 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-cinzel text-sm font-semibold">
                <Flame className="w-4 h-4" />
                <h4>{gear.category}</h4>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 font-mono leading-relaxed">
                {gear.items}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ETHOS PILLARS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 rounded-2xl glass-panel border border-neutral-800 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold font-cinzel text-white">True Emotional Candids</h3>
          <p className="text-xs text-neutral-400 leading-relaxed">
            We coach rather than force poses. By cultivating effortless trust, we capture the unscripted laughs, happy tears, and whispers that define genuine human bonds.
          </p>
        </div>

        <div className="p-8 rounded-2xl glass-panel border border-neutral-800 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold font-cinzel text-white">Bespoke Color Signature</h3>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Every image is hand-retouched with meticulous attention to skin tones, highlight roll-offs, and fine-art tonal curves that stand the test of decades.
          </p>
        </div>

        <div className="p-8 rounded-2xl glass-panel border border-neutral-800 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold font-cinzel text-white">End-to-End Archival Delivery</h3>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Your high-resolution gallery is hosted securely in the cloud with instant high-speed downloads, paired with bespoke hand-bound Italian leather albums.
          </p>
        </div>
      </section>
    </div>
  );
};
