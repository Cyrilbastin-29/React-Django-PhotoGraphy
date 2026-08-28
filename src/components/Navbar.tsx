import React, { useState, useEffect } from 'react';
import { Camera, Heart, User, LogOut, ShieldCheck, Menu, X, Calendar, Code, ChevronDown, Sparkles } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserType | null;
  favoritesCount: number;
  onOpenAuthModal: (mode?: 'login' | 'register') => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentUser,
  favoritesCount,
  onOpenAuthModal,
  onLogout,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'services', label: 'Services' },
    { id: 'booking', label: 'Booking' },
    { id: 'contact', label: 'Contact' },
    { id: 'django-source', label: 'Django Code', badge: 'Source' },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#08090bcc]/90 backdrop-blur-xl border-b border-amber-500/15 shadow-2xl py-3.5'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400/20 via-amber-500/10 to-transparent border border-amber-400/30 flex items-center justify-center text-amber-400 group-hover:border-amber-400 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-all duration-300">
            <Camera className="w-5 h-5 text-amber-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-cinzel font-bold tracking-wider text-white group-hover:text-amber-300 transition-colors">
              NAVI <span className="text-amber-400 font-light">PHOTOGRAPHY</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 font-medium">
              By Cyril Bastin A
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative px-3.5 py-2 text-sm font-medium transition-all duration-200 rounded-lg flex items-center gap-1.5 ${
                  isActive
                    ? 'text-amber-400 font-semibold'
                    : 'text-neutral-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
                {link.badge && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                    {link.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-gradient-to-r from-amber-400 to-amber-200 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons & User Dropdown */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Favorites Button */}
          {currentUser && (
            <button
              onClick={() => handleNavClick('favorites')}
              className="relative p-2.5 rounded-xl bg-neutral-900/60 border border-neutral-800 text-neutral-300 hover:text-rose-400 hover:border-rose-500/30 transition-all"
              title="My Favorites"
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </button>
          )}

          {/* Book Now Action */}
          <button
            onClick={() => handleNavClick('booking')}
            className="gold-btn px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center gap-2"
          >
            <Calendar className="w-3.5 h-3.5" />
            Book Shoot
          </button>

          {/* User Profile / Login */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-neutral-900/80 hover:bg-neutral-800/80 border border-amber-500/20 text-sm text-neutral-200 transition-all"
              >
                <img
                  src={currentUser.profile.profileImage}
                  alt={currentUser.fullName}
                  className="w-7 h-7 rounded-full object-cover border border-amber-400/40"
                />
                <span className="font-medium max-w-[100px] truncate text-xs">
                  {currentUser.fullName.split(' ')[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-panel border border-amber-500/25 shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 py-2 border-b border-neutral-800">
                    <p className="text-xs font-semibold text-white">{currentUser.fullName}</p>
                    <p className="text-[11px] text-neutral-400 truncate">{currentUser.email}</p>
                    {currentUser.isAdmin && (
                      <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-amber-400 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                        <ShieldCheck className="w-3 h-3" /> Master Admin
                      </span>
                    )}
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => handleNavClick('user-dashboard')}
                      className="w-full px-4 py-2 text-left text-xs text-neutral-300 hover:text-amber-400 hover:bg-neutral-800/50 flex items-center gap-2.5"
                    >
                      <User className="w-3.5 h-3.5" /> Client Dashboard
                    </button>

                    <button
                      onClick={() => handleNavClick('favorites')}
                      className="w-full px-4 py-2 text-left text-xs text-neutral-300 hover:text-rose-400 hover:bg-neutral-800/50 flex items-center gap-2.5"
                    >
                      <Heart className="w-3.5 h-3.5 text-rose-400" /> My Saved Photos ({favoritesCount})
                    </button>

                    {currentUser.isAdmin && (
                      <button
                        onClick={() => handleNavClick('admin-dashboard')}
                        className="w-full px-4 py-2 text-left text-xs text-amber-300 hover:text-amber-200 hover:bg-amber-500/10 flex items-center gap-2.5 font-medium"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Admin Studio Panel
                      </button>
                    )}

                    <button
                      onClick={() => handleNavClick('django-source')}
                      className="w-full px-4 py-2 text-left text-xs text-neutral-300 hover:text-amber-400 hover:bg-neutral-800/50 flex items-center gap-2.5"
                    >
                      <Code className="w-3.5 h-3.5 text-amber-400" /> Django Backend Files
                    </button>
                  </div>

                  <div className="pt-1 border-t border-neutral-800">
                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        onLogout();
                      }}
                      className="w-full px-4 py-2 text-left text-xs text-rose-400 hover:bg-rose-500/10 flex items-center gap-2.5"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuthModal('login')}
                className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-neutral-200 hover:text-amber-400 hover:bg-white/5 transition-all"
              >
                Sign In
              </button>
              <button
                onClick={() => onOpenAuthModal('register')}
                className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700 transition-all"
              >
                Register
              </button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-neutral-200 hover:text-amber-400 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-3 pb-6 bg-neutral-950/95 border-b border-amber-500/20 backdrop-blur-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`px-4 py-3 rounded-xl text-left text-sm font-medium transition-colors flex items-center justify-between ${
                  activeTab === link.id
                    ? 'bg-amber-500/15 text-amber-400 font-semibold'
                    : 'text-neutral-300 hover:bg-neutral-900'
                }`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold">
                    {link.badge}
                  </span>
                )}
              </button>
            ))}

            <div className="pt-4 mt-2 border-t border-neutral-800 space-y-2">
              {currentUser ? (
                <>
                  <div className="flex items-center gap-3 px-3 py-2 bg-neutral-900 rounded-xl">
                    <img
                      src={currentUser.profile.profileImage}
                      alt={currentUser.fullName}
                      className="w-9 h-9 rounded-full object-cover border border-amber-400"
                    />
                    <div>
                      <p className="text-xs font-semibold text-white">{currentUser.fullName}</p>
                      <p className="text-[11px] text-neutral-400">{currentUser.email}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleNavClick('user-dashboard')}
                    className="w-full px-4 py-2.5 rounded-xl text-left text-sm text-neutral-200 hover:bg-neutral-900 flex items-center gap-2"
                  >
                    <User className="w-4 h-4 text-amber-400" /> Client Dashboard
                  </button>

                  <button
                    onClick={() => handleNavClick('favorites')}
                    className="w-full px-4 py-2.5 rounded-xl text-left text-sm text-neutral-200 hover:bg-neutral-900 flex items-center justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-rose-400" /> Saved Favorites
                    </span>
                    <span className="text-xs bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full">
                      {favoritesCount}
                    </span>
                  </button>

                  {currentUser.isAdmin && (
                    <button
                      onClick={() => handleNavClick('admin-dashboard')}
                      className="w-full px-4 py-2.5 rounded-xl text-left text-sm text-amber-300 hover:bg-amber-500/10 flex items-center gap-2 font-medium"
                    >
                      <ShieldCheck className="w-4 h-4 text-amber-400" /> Master Admin Studio
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onLogout();
                    }}
                    className="w-full px-4 py-2.5 rounded-xl text-left text-sm text-rose-400 hover:bg-rose-500/10 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAuthModal('login');
                    }}
                    className="py-2.5 text-center text-xs font-semibold rounded-xl bg-neutral-900 text-neutral-200 border border-neutral-800"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAuthModal('register');
                    }}
                    className="py-2.5 text-center text-xs font-semibold rounded-xl gold-btn"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
