import React, { useState } from 'react';
import { PhotographyStore } from '../services/storage';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Camera, 
  Instagram, 
  MessageSquare 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Please provide your name.';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errs.email = 'Please provide a valid email.';
    if (!subject.trim()) errs.subject = 'Subject is required.';
    if (!message.trim() || message.length < 10) errs.message = 'Please provide a message of at least 10 characters.';
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      PhotographyStore.saveMessage({
        name,
        email,
        phone,
        subject,
        message,
      });

      setIsSubmitting(false);
      setSuccessMsg(true);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');

      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
          colors: ['#d4af37', '#ffffff'],
        });
      } catch (err) {}
    }, 500);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <MessageSquare className="w-4 h-4" />
          <span>Get In Touch</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-cinzel text-white">
          Contact Navi Photography
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-light">
          Have an upcoming campaign, wedding inquiry, or press question? Connect directly with Cyril Bastin A and the studio team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Contact Info & Studio Locations (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-8 rounded-3xl border border-neutral-800 space-y-8">
            <div>
              <h3 className="text-2xl font-bold font-cinzel text-white mb-2">
                Atelier & Inquiries
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Whether in our New York studio, Paris gallery, or on a remote location, we look forward to collaborating with you.
              </p>
            </div>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white font-cinzel text-sm">Primary Flagship Atelier</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Studio Navi, 450 Lexington Avenue, Suite 1800<br />
                    New York, NY 10017
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-1">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white font-cinzel text-sm">Direct Email</h4>
                  <a
                    href="mailto:cyril.bastin@naviphotography.com"
                    className="text-xs text-amber-400 hover:underline block mt-0.5"
                  >
                    cyril.bastin@naviphotography.com
                  </a>
                  <span className="text-[11px] text-neutral-500">Concierge: contact@naviphotography.com</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white font-cinzel text-sm">Studio Phone & WhatsApp</h4>
                  <p className="text-xs text-neutral-300 mt-0.5">+1 (555) 839-2041</p>
                  <span className="text-[11px] text-neutral-500">Mon - Sat: 9:00 AM - 7:00 PM EST</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-1">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white font-cinzel text-sm">Office Hours</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Studio Visits by Scheduled Appointment Only.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
              <span className="text-xs text-neutral-400">Social Portfolios:</span>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-amber-300 font-mono">
                  @naviphotography
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Contact Form (7 Cols) */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-neutral-800 shadow-2xl relative">
            <h3 className="text-2xl font-bold font-cinzel text-white mb-2">
              Send Cyril A Message
            </h3>
            <p className="text-xs text-neutral-400 mb-6">
              All messages are saved into our Django backend message queue and routed immediately.
            </p>

            {successMsg && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-start gap-3 animate-in fade-in duration-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <p className="font-bold font-cinzel text-sm text-white">Message Dispatched Successfully!</p>
                  <p className="text-emerald-200/90 mt-1">
                    Thank you for reaching out to Navi Photography. We have logged your request and will respond within 24 hours.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                    Your Name <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Jonathan Sterling"
                    className={`w-full px-4 py-3 rounded-xl bg-neutral-900 border text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors ${
                      errors.name ? 'border-rose-500/70' : 'border-neutral-800 focus:border-amber-500/60'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                    Email Address <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. jonathan@example.com"
                    className={`w-full px-4 py-3 rounded-xl bg-neutral-900 border text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors ${
                      errors.email ? 'border-rose-500/70' : 'border-neutral-800 focus:border-amber-500/60'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                    Phone (Optional)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-amber-500/60 focus:outline-none text-sm text-white placeholder-neutral-600 transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                    Subject <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Lookbook Campaign / Wedding Inquiry"
                    className={`w-full px-4 py-3 rounded-xl bg-neutral-900 border text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors ${
                      errors.subject ? 'border-rose-500/70' : 'border-neutral-800 focus:border-amber-500/60'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Message <span className="text-amber-400">*</span>
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your vision, timeline, specific requirements, or queries..."
                  className={`w-full px-4 py-3 rounded-xl bg-neutral-900 border text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors resize-none ${
                    errors.message ? 'border-rose-500/70' : 'border-neutral-800 focus:border-amber-500/60'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Sending Message...
                  </span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message Directly</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
