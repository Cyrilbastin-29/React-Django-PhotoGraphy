import React from 'react';
import { Camera, Mail, Phone, MapPin, Instagram, Youtube, Award, Heart, ShieldCheck, Code } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#050608] border-t border-neutral-850 text-neutral-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-14">
          {/* Col 1: Studio Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-lg font-cinzel font-bold text-white tracking-wider">
                  NAVI <span className="text-amber-400 font-light">PHOTOGRAPHY</span>
                </h4>
                <p className="text-[10px] uppercase tracking-widest text-neutral-400">
                  By Cyril Bastin A
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-neutral-400">
              International fine-art & documentary photography studio crafting timeless visual heirlooms. Specializing in luxury destination weddings, editorial portraits, and haute couture campaigns.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-amber-400/90">
              <Award className="w-4 h-4 text-amber-400 shrink-0" />
              <span>WPJA & Vogue Featured Master Photographer</span>
            </div>
          </div>

          {/* Col 2: Navigation & Services */}
          <div>
            <h5 className="text-sm font-semibold uppercase tracking-widest text-white mb-4 font-cinzel">
              Portfolios & Services
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => { setActiveTab('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-amber-400 transition-colors"
                >
                  Wedding Photography
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveTab('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-amber-400 transition-colors"
                >
                  Fine-Art Portraits
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveTab('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-amber-400 transition-colors"
                >
                  Fashion & Lookbooks
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveTab('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-amber-400 transition-colors"
                >
                  Pre-Wedding & Destination
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActiveTab('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="hover:text-amber-400 transition-colors"
                >
                  Pricing & Collections
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Studio Contact */}
          <div>
            <h5 className="text-sm font-semibold uppercase tracking-widest text-white mb-4 font-cinzel">
              Studio & Bookings
            </h5>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>Atelier Navi, 450 Lexington Ave, New York & Worldwide Travel</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href="mailto:cyril.bastin@naviphotography.com" className="hover:text-amber-400 transition-colors">
                  cyril.bastin@naviphotography.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+1 (555) 839-2041</span>
              </li>
              <li className="pt-2">
                <button
                  onClick={() => { setActiveTab('booking'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="px-3.5 py-1.5 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-semibold hover:bg-amber-500 hover:text-black transition-all"
                >
                  Reserve Wedding / Event Date
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Project Info & Django Full-Stack */}
          <div>
            <h5 className="text-sm font-semibold uppercase tracking-widest text-white mb-4 font-cinzel">
              Technology & Specs
            </h5>
            <p className="text-xs text-neutral-400 leading-relaxed mb-4">
              Designed as a production-grade full stack Python Django web application with SQLite ORM, custom authentication, CSRF safety, media management & responsive UI.
            </p>
            <div className="space-y-2">
              <button
                onClick={() => { setActiveTab('django-source'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:border-amber-500/50 hover:text-amber-300 transition-all"
              >
                <span className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-amber-400" /> Django Source Files
                </span>
                <span className="text-[10px] text-amber-400 font-mono">100% Complete</span>
              </button>

              <button
                onClick={() => { setActiveTab('admin-dashboard'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:border-amber-500/50 hover:text-amber-300 transition-all"
              >
                <span className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400" /> Admin Studio Panel
                </span>
                <span className="text-[10px] text-neutral-400">Live CRUD</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} Navi Photography by Cyril Bastin A. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1">
              Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline mx-0.5" /> for timeless memories
            </span>
            <span className="text-neutral-500">|</span>
            <span className="text-amber-400/90 font-medium">Django & React Full Stack</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
