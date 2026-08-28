import React, { useState, useEffect } from 'react';
import { Service, Booking, User } from '../types';
import { PhotographyStore } from '../services/storage';
import confetti from 'canvas-confetti';
import { 
  Calendar, 
  User as UserIcon, 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  CheckCircle2, 
  Sparkles, 
  AlertCircle, 
  Clock, 
  ShieldCheck,
  CreditCard,
  Camera
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookingPageProps {
  services: Service[];
  preSelectedService?: Service | null;
  currentUser: User | null;
  onBookingSuccess: (booking: Booking) => void;
  setActiveTab: (tab: string) => void;
}

export const BookingPage: React.FC<BookingPageProps> = ({
  services,
  preSelectedService,
  currentUser,
  onBookingSuccess,
  setActiveTab,
}) => {
  const [name, setName] = useState(currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.profile.phone || '');
  const [eventDate, setEventDate] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState(
    preSelectedService?.id || (services.length > 0 ? services[0].id : '')
  );
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedBooking, setSubmittedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (preSelectedService) {
      setSelectedServiceId(preSelectedService.id);
    }
  }, [preSelectedService]);

  const selectedService = services.find(s => s.id === selectedServiceId) || services[0];

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Full name is required.';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errs.email = 'Please provide a valid email address.';
    if (!phone.trim()) errs.phone = 'Phone number is required for date coordination.';
    if (!eventDate) errs.eventDate = 'Please select your preferred event/shoot date.';
    if (!location.trim()) errs.location = 'Please specify the city, venue, or location.';
    if (!selectedServiceId) errs.service = 'Please select a photography service.';
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newBooking = PhotographyStore.saveBooking({
        userId: currentUser?.id,
        name,
        email,
        phone,
        eventDate,
        serviceId: selectedServiceId,
        serviceTitle: selectedService ? selectedService.title : 'Custom Photography',
        location,
        message,
        estimatedPrice: selectedService?.price || 999,
        status: 'Pending',
      });

      setIsSubmitting(false);
      setSubmittedBooking(newBooking);
      onBookingSuccess(newBooking);

      // Trigger confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#d4af37', '#f5df88', '#ffffff', '#e5e7eb'],
        });
      } catch (err) {
        // Safe fallback
      }
    }, 600);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <Calendar className="w-4 h-4" />
          <span>Reserve Your Date</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-cinzel text-white">
          Book A Photography Session
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-light">
          Submit your event details below. Cyril Bastin A will review your date and reach out within 24 hours with a custom proposal.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Form (7 Cols) */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-neutral-800 shadow-2xl relative">
            <h2 className="text-xl sm:text-2xl font-bold font-cinzel text-white mb-6 flex items-center gap-3">
              <Camera className="w-5 h-5 text-amber-400" />
              <span>Event & Session Details</span>
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Selection */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Select Photography Service <span className="text-amber-400">*</span>
                </label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-amber-500/60 focus:outline-none text-sm text-white transition-colors"
                >
                  {services.map((svc) => (
                    <option key={svc.id} value={svc.id} className="bg-neutral-900 text-white">
                      {svc.title} — Starting from ${svc.price.toLocaleString()}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="text-xs text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.service}
                  </p>
                )}
              </div>

              {/* Name & Email in 2 Cols */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                    Full Name <span className="text-amber-400">*</span>
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Victoria Montgomery"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-900 border text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors ${
                        errors.name ? 'border-rose-500/70' : 'border-neutral-800 focus:border-amber-500/60'
                      }`}
                    />
                  </div>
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
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. victoria@example.com"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-900 border text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors ${
                        errors.email ? 'border-rose-500/70' : 'border-neutral-800 focus:border-amber-500/60'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone & Event Date in 2 Cols */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                    Phone Number <span className="text-amber-400">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-900 border text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors ${
                        errors.phone ? 'border-rose-500/70' : 'border-neutral-800 focus:border-amber-500/60'
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                    Event / Shoot Date <span className="text-amber-400">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-900 border text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors ${
                        errors.eventDate ? 'border-rose-500/70' : 'border-neutral-800 focus:border-amber-500/60'
                      }`}
                    />
                  </div>
                  {errors.eventDate && (
                    <p className="text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.eventDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Event Location / Venue <span className="text-amber-400">*</span>
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Oheka Castle, Huntington NY / Amalfi Coast, Italy"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-900 border text-sm text-white placeholder-neutral-600 focus:outline-none transition-colors ${
                      errors.location ? 'border-rose-500/70' : 'border-neutral-800 focus:border-amber-500/60'
                    }`}
                  />
                </div>
                {errors.location && (
                  <p className="text-xs text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.location}
                  </p>
                )}
              </div>

              {/* Message / Vision */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Vision, Guest Count & Special Requests
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-neutral-500" />
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your story, aesthetic moodboard, estimated timeline, or specific shot lists..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-amber-500/60 focus:outline-none text-sm text-white placeholder-neutral-600 transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-3 shadow-xl transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Saving Booking to Django Database...
                  </span>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confirm & Submit Booking Request</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Summary Sidebar (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Selected Service Card */}
          {selectedService && (
            <div className="glass-panel p-6 rounded-3xl border border-amber-500/25 space-y-5">
              <div className="relative h-44 rounded-2xl overflow-hidden">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold">
                    Selected Collection
                  </span>
                  <h3 className="text-xl font-bold font-cinzel text-white">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-neutral-800">
                <span className="text-xs text-neutral-400">Estimated Starting Investment:</span>
                <span className="text-xl font-cinzel font-bold text-amber-400">
                  ${selectedService.price.toLocaleString()}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold font-cinzel uppercase tracking-wider text-neutral-300">
                  Included in this package:
                </p>
                <ul className="space-y-2">
                  {selectedService.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-2 text-xs text-neutral-400">
                <div className="flex items-center gap-2 text-amber-400 font-semibold font-cinzel">
                  <ShieldCheck className="w-4 h-4" />
                  <span>No Immediate Charge</span>
                </div>
                <p>
                  Dates are reserved upon contract signature and 50% retainer. Submitting this form checks availability and secures your priority in Cyril Bastin's calendar.
                </p>
              </div>
            </div>
          )}

          {/* Quick Studio Promise */}
          <div className="glass-panel p-6 rounded-3xl border border-neutral-800 space-y-3">
            <h4 className="text-sm font-bold font-cinzel text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Response Time Guarantee</span>
            </h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              We respond to all inquiries within 24 hours. For urgent weekend wedding dates, feel free to call our concierge directly at <strong>+1 (555) 839-2041</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {submittedBooking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-md w-full glass-panel border border-amber-500/40 rounded-3xl p-8 text-center space-y-6 shadow-2xl"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 text-black flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(212,175,55,0.5)]">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Booking Recorded
                </span>
                <h3 className="text-2xl font-bold font-cinzel text-white">
                  Thank You, {submittedBooking.name}!
                </h3>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  Your shoot request for <strong>{submittedBooking.serviceTitle}</strong> on <strong>{submittedBooking.eventDate}</strong> in <strong>{submittedBooking.location}</strong> has been saved to the database.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-800 text-left space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Booking ID:</span>
                  <span className="text-amber-300 font-mono font-bold">{submittedBooking.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Status:</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold">
                    {submittedBooking.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Estimated Quote:</span>
                  <span className="text-white font-bold">${submittedBooking.estimatedPrice?.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {
                    setSubmittedBooking(null);
                    setActiveTab('user-dashboard');
                  }}
                  className="w-full py-3 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider"
                >
                  View In My Client Dashboard
                </button>
                <button
                  onClick={() => setSubmittedBooking(null)}
                  className="w-full py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-medium"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
