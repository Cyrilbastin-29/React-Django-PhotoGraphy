import React, { useState, useEffect } from 'react';
import { 
  Photo, 
  Category, 
  Service, 
  Booking, 
  ContactMessage, 
  Testimonial, 
  User 
} from './types';
import { PhotographyStore } from './services/storage';

// Components
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ServicesPage } from './pages/ServicesPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { DjangoCodeExplorerPage } from './pages/DjangoCodeExplorerPage';
import { AuthModal } from './pages/AuthModal';

export const App: React.FC = () => {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('home');

  // Core Data States from Django Store
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  
  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  // Lightbox State
  const [lightboxPhoto, setLightboxPhoto] = useState<Photo | null>(null);

  // Selected Service to pre-fill on Booking Page
  const [preSelectedService, setPreSelectedService] = useState<Service | null>(null);

  // Initial Data Load & Refresh helper
  const refreshData = () => {
    setPhotos(PhotographyStore.getPhotos());
    setCategories(PhotographyStore.getCategories());
    setServices(PhotographyStore.getServices());
    setBookings(PhotographyStore.getBookings());
    setMessages(PhotographyStore.getMessages());
    setTestimonials(PhotographyStore.getTestimonials());
    setUsers(PhotographyStore.getUsers());
    setCurrentUser(PhotographyStore.getCurrentUser());
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Sync favorites
  const favoritePhotos = PhotographyStore.getFavoritePhotos(currentUser?.id);

  // Handlers
  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuth = (mode: 'login' | 'register' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleLogout = () => {
    PhotographyStore.logout();
    setCurrentUser(null);
    if (activeTab === 'user-dashboard' || activeTab === 'admin-dashboard') {
      setActiveTab('home');
    }
  };

  const handleToggleFavorite = (photoId: string) => {
    if (!currentUser) {
      handleOpenAuth('login');
      return;
    }
    PhotographyStore.toggleFavorite(currentUser.id, photoId);
    refreshData();
  };

  const handleSelectServiceForBooking = (service: Service) => {
    setPreSelectedService(service);
    handleTabChange('booking');
  };

  const handleBookingSuccess = (newBooking: Booking) => {
    refreshData();
  };

  return (
    <div className="min-h-screen bg-[#08090b] text-neutral-100 selection:bg-amber-500/30 selection:text-amber-200 flex flex-col justify-between">
      {/* Top Fixed Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        currentUser={currentUser}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
        favoriteCount={favoritePhotos.length}
      />

      {/* Main Routed Page Content */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <HomePage
            photos={photos}
            services={services}
            testimonials={testimonials}
            onSelectPhoto={setLightboxPhoto}
            onToggleFavorite={handleToggleFavorite}
            favorites={favoritePhotos.map(p => p.id)}
            setActiveTab={handleTabChange}
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />
        )}

        {activeTab === 'about' && (
          <AboutPage setActiveTab={handleTabChange} />
        )}

        {activeTab === 'gallery' && (
          <GalleryPage
            photos={photos}
            categories={categories}
            favorites={favoritePhotos.map(p => p.id)}
            onToggleFavorite={handleToggleFavorite}
            onSelectPhoto={setLightboxPhoto}
          />
        )}

        {activeTab === 'services' && (
          <ServicesPage
            services={services}
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />
        )}

        {activeTab === 'booking' && (
          <BookingPage
            services={services}
            preSelectedService={preSelectedService}
            currentUser={currentUser}
            onBookingSuccess={handleBookingSuccess}
            setActiveTab={handleTabChange}
          />
        )}

        {activeTab === 'contact' && (
          <ContactPage />
        )}

        {activeTab === 'favorites' && (
          <FavoritesPage
            favoritePhotos={favoritePhotos}
            currentUser={currentUser}
            onSelectPhoto={setLightboxPhoto}
            onRemoveFavorite={(photoId) => handleToggleFavorite(photoId)}
            setActiveTab={handleTabChange}
            onOpenAuthModal={() => handleOpenAuth('login')}
          />
        )}

        {activeTab === 'user-dashboard' && currentUser && (
          <UserDashboardPage
            currentUser={currentUser}
            bookings={bookings}
            favoritePhotos={favoritePhotos}
            onSelectPhoto={setLightboxPhoto}
            onRemoveFavorite={(photoId) => handleToggleFavorite(photoId)}
            setActiveTab={handleTabChange}
            onUserUpdated={(u) => {
              setCurrentUser(u);
              refreshData();
            }}
          />
        )}

        {activeTab === 'admin-dashboard' && (
          <AdminDashboardPage
            photos={photos}
            categories={categories}
            services={services}
            bookings={bookings}
            messages={messages}
            testimonials={testimonials}
            users={users}
            onDataChanged={refreshData}
            onSelectPhoto={setLightboxPhoto}
          />
        )}

        {activeTab === 'django-code' && (
          <DjangoCodeExplorerPage />
        )}
      </main>

      {/* Global Luxury Footer */}
      <Footer setActiveTab={handleTabChange} />

      {/* Fullscreen High-Resolution Lightbox Viewer */}
      <Lightbox
        photo={lightboxPhoto}
        photos={photos}
        allPhotos={photos}
        isOpen={!!lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
        onSelectPhoto={setLightboxPhoto}
        onNavigatePhoto={setLightboxPhoto}
        isFavorite={lightboxPhoto ? favoritePhotos.some(p => p.id === lightboxPhoto.id) : false}
        isFavorited={lightboxPhoto ? favoritePhotos.some(p => p.id === lightboxPhoto.id) : false}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          refreshData();
        }}
      />
    </div>
  );
};

export default App;
