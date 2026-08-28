import React from 'react';
import { Service } from '../types';
import { 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  Clock, 
  Package, 
  ShieldCheck, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';

interface ServicesPageProps {
  services: Service[];
  onSelectServiceForBooking: (service: Service) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  services,
  onSelectServiceForBooking,
}) => {
  const faqs = [
    {
      q: 'How far in advance should we book our wedding or event?',
      a: 'We recommend booking 6 to 12 months in advance, especially for prime wedding season (May - October) and international destination dates.'
    },
    {
      q: 'Do you travel for destination photoshoots?',
      a: 'Yes! Cyril Bastin A regularly travels worldwide across North America, Europe, Asia, and the Caribbean. All travel and accommodation logistics are custom-quoted transparently.'
    },
    {
      q: 'What is the turnaround time for receiving our photographs?',
      a: 'A 15-photo highlight sneak-peek is delivered within 48 hours. The complete, fully color-graded 4K master gallery is delivered within 3-4 weeks.'
    },
    {
      q: 'Are high-resolution print rights included?',
      a: 'Yes, every collection includes full personal print and high-resolution digital download rights without watermarks.'
    }
  ];

  return (
    <div className="pt-28 pb-20 space-y-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Curated Offerings</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-cinzel text-white">
          Photography Services & Collections
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-light">
          Tailored photographic experiences backed by master lighting, world-class post-production, and heirloom delivery.
        </p>
      </div>

      {/* Services Grid (6 Core Requested Services) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            className="glass-panel glass-panel-hover rounded-3xl overflow-hidden border border-neutral-800 flex flex-col justify-between"
          >
            <div>
              {/* Image & Price Header */}
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-[#08090b]/30 to-transparent" />
                
                <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-xl bg-black/80 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-bold font-cinzel">
                  From ${service.price.toLocaleString()}
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold font-cinzel text-white">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-5">
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {service.description}
                </p>

                {/* Duration & Deliverables Quick Pills */}
                <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-300 py-2 border-y border-neutral-800/80">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{service.duration || 'Flexible Session'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{service.deliverables || 'Edited Master Files'}</span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400 font-cinzel">
                    What's Included
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-neutral-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Booking Action */}
            <div className="p-6 pt-0">
              <button
                onClick={() => onSelectServiceForBooking(service)}
                className="w-full py-3.5 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                <span>Book This Collection</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="p-8 rounded-3xl glass-panel border border-neutral-800 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="space-y-2">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold font-cinzel text-white">Full Contract & Insurance</h4>
          <p className="text-xs text-neutral-400">Complete legal clarity, $2M commercial liability insurance.</p>
        </div>
        <div className="space-y-2">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
            <Sparkles className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold font-cinzel text-white">Uncompressed 4K Delivery</h4>
          <p className="text-xs text-neutral-400">Private lifetime cloud backup with high-speed download links.</p>
        </div>
        <div className="space-y-2">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto">
            <Clock className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold font-cinzel text-white">Guaranteed Fast Delivery</h4>
          <p className="text-xs text-neutral-400">48-hour sneak peek preview and full delivery in 3-4 weeks.</p>
        </div>
      </div>

      {/* FAQ Accordion Section */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-cinzel text-white">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-neutral-900/70 border border-neutral-800 space-y-2">
              <h4 className="text-sm font-bold font-cinzel text-white flex items-center gap-2">
                <span className="text-amber-400">Q.</span> {faq.q}
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
