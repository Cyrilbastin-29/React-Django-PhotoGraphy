import React, { useState } from 'react';
import { User, Booking, Photo } from '../types';
import { PhotographyStore } from '../services/storage';
import { 
  User as UserIcon, 
  Calendar, 
  Heart, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  CheckCircle2, 
  Sparkles, 
  Trash2, 
  Eye, 
  Camera, 
  Edit3,
  ShieldCheck,
  Plus
} from 'lucide-react';

interface UserDashboardPageProps {
  currentUser: User;
  bookings: Booking[];
  favoritePhotos: Photo[];
  onSelectPhoto: (photo: Photo) => void;
  onRemoveFavorite: (photoId: string) => void;
  setActiveTab: (tab: string) => void;
  onUserUpdated: (user: User) => void;
}

export const UserDashboardPage: React.FC<UserDashboardPageProps> = ({
  currentUser,
  bookings,
  favoritePhotos,
  onSelectPhoto,
  onRemoveFavorite,
  setActiveTab,
  onUserUpdated,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'bookings' | 'favorites' | 'profile'>('bookings');
  
  // Profile Form States
  const [fullName, setFullName] = useState(currentUser.fullName);
  const [phone, setPhone] = useState(currentUser.profile.phone || '');
  const [location, setLocation] = useState(currentUser.profile.location || '');
  const [bio, setBio] = useState(currentUser.profile.bio || '');
  const [profileImage, setProfileImage] = useState(currentUser.profile.profileImage);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const currentUserEmail = currentUser.email?.toLowerCase();
  const userBookings = bookings.filter(
    b => b.userId === currentUser.id || (Boolean(b.email) && Boolean(currentUserEmail) && b.email.toLowerCase() === currentUserEmail)
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = PhotographyStore.updateUserProfile(currentUser.id, {
      fullName,
      phone,
      location,
      bio,
      profileImage,
    });
    if (updated) {
      onUserUpdated(updated);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const getStatusBadge = (status: Booking['status']) => {
    switch (status) {
      case 'Confirmed':
        return <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">Confirmed</span>;
      case 'Completed':
        return <span className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-bold">Completed</span>;
      case 'Cancelled':
        return <span className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold">Cancelled</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold">Pending Review</span>;
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header Profile Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="relative">
            <img
              src={currentUser.profile.profileImage}
              alt={currentUser.fullName}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-400/50 shadow-xl"
            />
            {currentUser.isAdmin && (
              <div className="absolute -bottom-2 -right-2 p-1 rounded-lg bg-amber-500 text-black" title="Master Admin">
                <ShieldCheck className="w-4 h-4" />
              </div>
            )}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold font-cinzel text-white">
                {currentUser.fullName}
              </h1>
              {currentUser.isAdmin && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                  Admin
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-400 flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-neutral-500" />
              {currentUser.email}
              {currentUser.profile.location && (
                <>
                  <span className="text-neutral-600">•</span>
                  <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                  {currentUser.profile.location}
                </>
              )}
            </p>
          </div>
        </div>

        {/* Quick Booking CTA */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => { setActiveTab('booking'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>New Booking</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-neutral-800 pb-2">
        <button
          onClick={() => setActiveSubTab('bookings')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
            activeSubTab === 'bookings'
              ? 'bg-amber-500 text-black font-bold'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>My Bookings ({userBookings.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('favorites')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
            activeSubTab === 'favorites'
              ? 'bg-amber-500 text-black font-bold'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Saved Favorites ({favoritePhotos.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('profile')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all ${
            activeSubTab === 'profile'
              ? 'bg-amber-500 text-black font-bold'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
          }`}
        >
          <Edit3 className="w-4 h-4" />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Sub-Tab 1: Bookings */}
      {activeSubTab === 'bookings' && (
        <div className="space-y-6">
          {userBookings.length === 0 ? (
            <div className="text-center py-16 glass-panel rounded-3xl border border-neutral-800 space-y-4">
              <Calendar className="w-12 h-12 text-neutral-600 mx-auto" />
              <h3 className="text-xl font-bold font-cinzel text-white">No Bookings Yet</h3>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                Ready to book your next wedding, portrait session, or editorial shoot?
              </p>
              <button
                onClick={() => { setActiveTab('booking'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="px-6 py-2.5 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider"
              >
                Book A Session Now
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {userBookings.map((b) => (
                <div
                  key={b.id}
                  className="glass-panel p-6 rounded-3xl border border-neutral-800 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-neutral-400 font-mono">#{b.id}</span>
                      {getStatusBadge(b.status)}
                    </div>

                    <h3 className="text-xl font-bold font-cinzel text-white">
                      {b.serviceTitle}
                    </h3>

                    <div className="space-y-1.5 text-xs text-neutral-300">
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-amber-400" />
                        <span>Event Date: <strong>{b.eventDate}</strong></span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        <span>Location: <strong>{b.location}</strong></span>
                      </p>
                      {b.estimatedPrice && (
                        <p className="flex items-center gap-2">
                          <span className="text-amber-400 font-bold">$</span>
                          <span>Quote: <strong>${b.estimatedPrice.toLocaleString()}</strong></span>
                        </p>
                      )}
                    </div>

                    {b.message && (
                      <p className="text-xs text-neutral-400 italic bg-neutral-900/60 p-3 rounded-xl border border-neutral-800">
                        "{b.message}"
                      </p>
                    )}

                    {b.adminNotes && (
                      <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300">
                        <strong>Studio Update:</strong> {b.adminNotes}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between text-[11px] text-neutral-500">
                    <span>Submitted: {new Date(b.createdAt).toLocaleDateString()}</span>
                    <span className="text-amber-400 font-medium">Under Studio Review</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sub-Tab 2: Favorites */}
      {activeSubTab === 'favorites' && (
        <div className="space-y-6">
          {favoritePhotos.length === 0 ? (
            <div className="text-center py-16 glass-panel rounded-3xl border border-neutral-800 space-y-4">
              <Heart className="w-12 h-12 text-neutral-600 mx-auto" />
              <h3 className="text-xl font-bold font-cinzel text-white">No Favorite Photos Saved</h3>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                Explore our gallery and click the heart icon on any photo to save it to your inspiration board.
              </p>
              <button
                onClick={() => { setActiveTab('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="px-6 py-2.5 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider"
              >
                Browse Visual Gallery
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoritePhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="group relative rounded-2xl overflow-hidden glass-panel border border-neutral-800 shadow-xl"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-950">
                    <img
                      src={photo.image}
                      alt={photo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-4 flex items-center justify-between bg-neutral-950">
                    <div>
                      <p className="text-xs font-bold font-cinzel text-white truncate max-w-[180px]">
                        {photo.title}
                      </p>
                      <p className="text-[10px] text-amber-400">{photo.categoryName}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectPhoto(photo)}
                        className="p-2 rounded-lg bg-neutral-800 hover:bg-amber-500 hover:text-black text-neutral-200 transition-colors"
                        title="View Fullscreen"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onRemoveFavorite(photo.id)}
                        className="p-2 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white transition-colors"
                        title="Remove from favorites"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sub-Tab 3: Edit Profile */}
      {activeSubTab === 'profile' && (
        <div className="max-w-2xl mx-auto glass-panel p-6 sm:p-10 rounded-3xl border border-neutral-800 shadow-2xl space-y-6">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold font-cinzel text-white">Client Profile & Preferences</h3>
            <p className="text-xs text-neutral-400">
              Manage your personal contact details, bio, and client profile image.
            </p>
          </div>

          {saveSuccess && (
            <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Profile updated successfully in Django database!</span>
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-5">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                Profile Avatar URL
              </label>
              <input
                type="url"
                value={profileImage}
                onChange={(e) => setProfileImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-amber-500/60 focus:outline-none text-xs text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-amber-500/60 focus:outline-none text-xs text-white"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-amber-500/60 focus:outline-none text-xs text-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                Location / City
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. San Francisco, CA / London, UK"
                className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-amber-500/60 focus:outline-none text-xs text-white"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                Personal Bio / Photography Notes
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Share your personal style or wedding details..."
                className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-amber-500/60 focus:outline-none text-xs text-white resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider shadow-lg"
            >
              Save Profile Changes
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
