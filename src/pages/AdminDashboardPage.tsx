import React, { useState } from 'react';
import { 
  Photo, 
  Category, 
  Service, 
  Booking, 
  Testimonial, 
  ContactMessage, 
  User, 
  BookingStatus 
} from '../types';
import { PhotographyStore } from '../services/storage';
import { 
  ShieldCheck, 
  Camera, 
  FolderPlus, 
  Briefcase, 
  Calendar, 
  MessageSquare, 
  Star, 
  Users, 
  Plus, 
  Trash2, 
  Edit3, 
  CheckCircle2, 
  Eye, 
  RefreshCw, 
  AlertCircle,
  Clock,
  Sparkles,
  MapPin
} from 'lucide-react';

interface AdminDashboardPageProps {
  photos: Photo[];
  categories: Category[];
  services: Service[];
  bookings: Booking[];
  messages: ContactMessage[];
  testimonials: Testimonial[];
  users: User[];
  onDataChanged: () => void;
  onSelectPhoto: (photo: Photo) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  photos,
  categories,
  services,
  bookings,
  messages,
  testimonials,
  users,
  onDataChanged,
  onSelectPhoto,
}) => {
  const [activeTab, setActiveTab] = useState<'photos' | 'categories' | 'services' | 'bookings' | 'messages' | 'testimonials' | 'users'>('photos');

  // Photo Modal
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [editingPhoto, setEditingPhoto] = useState<Photo | null>(null);
  const [photoForm, setPhotoForm] = useState({
    title: '',
    image: '',
    categoryId: categories[0]?.id || '',
    description: '',
    featured: false,
    cameraGear: 'Sony A1 • 50mm f/1.2 GM',
    location: 'Studio Navi, New York',
  });

  // Category Modal
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [catForm, setCatForm] = useState({ name: '', description: '', coverImage: '' });

  // Testimonial Modal
  const [testModalOpen, setTestModalOpen] = useState(false);
  const [testForm, setTestForm] = useState({ name: '', role: '', message: '', rating: 5, image: '' });

  // Status update message
  const [actionAlert, setActionAlert] = useState<string | null>(null);

  const showAlert = (msg: string) => {
    setActionAlert(msg);
    setTimeout(() => setActionAlert(null), 3000);
  };

  // Photo Actions
  const handleOpenPhotoModal = (photo?: Photo) => {
    if (photo) {
      setEditingPhoto(photo);
      setPhotoForm({
        title: photo.title,
        image: photo.image,
        categoryId: photo.categoryId,
        description: photo.description,
        featured: photo.featured,
        cameraGear: photo.cameraGear || '',
        location: photo.location || '',
      });
    } else {
      setEditingPhoto(null);
      setPhotoForm({
        title: '',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
        categoryId: categories[0]?.id || '',
        description: '',
        featured: false,
        cameraGear: 'Sony A1 • 50mm f/1.2 GM',
        location: 'New York, NY',
      });
    }
    setPhotoModalOpen(true);
  };

  const handleSavePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoForm.title.trim() || !photoForm.image.trim()) {
      alert('Title and Image URL are required.');
      return;
    }

    PhotographyStore.savePhoto({
      id: editingPhoto ? editingPhoto.id : undefined,
      title: photoForm.title,
      image: photoForm.image,
      categoryId: photoForm.categoryId,
      description: photoForm.description,
      featured: photoForm.featured,
      cameraGear: photoForm.cameraGear,
      location: photoForm.location,
    });

    setPhotoModalOpen(false);
    onDataChanged();
    showAlert(editingPhoto ? 'Photo updated successfully!' : 'New photo added to database!');
  };

  const handleDeletePhoto = (id: string) => {
    if (window.confirm('Are you sure you want to delete this photo from the Django database?')) {
      PhotographyStore.deletePhoto(id);
      onDataChanged();
      showAlert('Photo removed from database.');
    }
  };

  // Category Actions
  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catForm.name.trim()) return;

    PhotographyStore.saveCategory({
      name: catForm.name,
      description: catForm.description,
      coverImage: catForm.coverImage,
    });

    setCatModalOpen(false);
    setCatForm({ name: '', description: '', coverImage: '' });
    onDataChanged();
    showAlert('New category created!');
  };

  const handleDeleteCategory = (id: string) => {
    if (window.confirm('Delete category? Photos will remain in system.')) {
      PhotographyStore.deleteCategory(id);
      onDataChanged();
      showAlert('Category deleted.');
    }
  };

  // Booking Actions
  const handleUpdateBookingStatus = (id: string, status: BookingStatus) => {
    const notes = prompt(`Add status update note (e.g. "Deposit received", "Contract sent"):`);
    PhotographyStore.updateBookingStatus(id, status, notes || undefined);
    onDataChanged();
    showAlert(`Booking status updated to ${status}!`);
  };

  const handleDeleteBooking = (id: string) => {
    if (window.confirm('Delete this booking record?')) {
      PhotographyStore.deleteBooking(id);
      onDataChanged();
      showAlert('Booking record removed.');
    }
  };

  // Message Actions
  const handleMarkMessageRead = (id: string) => {
    PhotographyStore.markMessageRead(id, true);
    onDataChanged();
    showAlert('Message marked as read.');
  };

  const handleReplyMessage = (id: string) => {
    PhotographyStore.replyMessage(id);
    onDataChanged();
    showAlert('Reply recorded & message marked as answered.');
  };

  const handleDeleteMessage = (id: string) => {
    if (window.confirm('Delete contact message?')) {
      PhotographyStore.deleteMessage(id);
      onDataChanged();
      showAlert('Message deleted.');
    }
  };

  // Testimonials Actions
  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testForm.name || !testForm.message) return;
    PhotographyStore.saveTestimonial(testForm);
    setTestModalOpen(false);
    setTestForm({ name: '', role: '', message: '', rating: 5, image: '' });
    onDataChanged();
    showAlert('Client testimonial saved!');
  };

  const handleDeleteTestimonial = (id: string) => {
    PhotographyStore.deleteTestimonial(id);
    onDataChanged();
    showAlert('Testimonial removed.');
  };

  // Database Reset
  const handleResetDatabase = () => {
    if (window.confirm('Reset all photos, bookings, and messages to initial seed demo records?')) {
      PhotographyStore.resetToDefault();
      onDataChanged();
      showAlert('Database restored to production seed state.');
    }
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Admin Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold font-cinzel text-white">
                Studio Management Studio
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold font-mono">
                Django Admin
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">
              Live CRUD control panel for photos, categories, bookings, messages & clients.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleResetDatabase}
            className="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs text-neutral-300 flex items-center gap-2 transition-all"
            title="Reset database to seed defaults"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo DB</span>
          </button>
        </div>
      </div>

      {/* Alert toast */}
      {actionAlert && (
        <div className="p-4 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-200 text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-150">
          <CheckCircle2 className="w-4 h-4 text-amber-400" />
          <span>{actionAlert}</span>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-2xl glass-panel border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 mb-1">
            <span className="text-[11px] font-bold uppercase">Photos</span>
            <Camera className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold font-cinzel text-white">{photos.length}</p>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 mb-1">
            <span className="text-[11px] font-bold uppercase">Bookings</span>
            <Calendar className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold font-cinzel text-white">{bookings.length}</p>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 mb-1">
            <span className="text-[11px] font-bold uppercase">Categories</span>
            <FolderPlus className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold font-cinzel text-white">{categories.length}</p>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 mb-1">
            <span className="text-[11px] font-bold uppercase">Services</span>
            <Briefcase className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold font-cinzel text-white">{services.length}</p>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 mb-1">
            <span className="text-[11px] font-bold uppercase">Messages</span>
            <MessageSquare className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold font-cinzel text-white">
            {messages.filter(m => !m.isRead).length} <span className="text-xs font-normal text-neutral-500">new</span>
          </p>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 mb-1">
            <span className="text-[11px] font-bold uppercase">Patrons</span>
            <Users className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold font-cinzel text-white">{users.length}</p>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-neutral-800">
        <button
          onClick={() => setActiveTab('photos')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'photos' ? 'bg-amber-500 text-black font-bold' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Camera className="w-4 h-4" />
          <span>Photos ({photos.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('bookings')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'bookings' ? 'bg-amber-500 text-black font-bold' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Bookings ({bookings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('messages')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'messages' ? 'bg-amber-500 text-black font-bold' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Messages ({messages.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('categories')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'categories' ? 'bg-amber-500 text-black font-bold' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <FolderPlus className="w-4 h-4" />
          <span>Categories ({categories.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('testimonials')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'testimonials' ? 'bg-amber-500 text-black font-bold' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Star className="w-4 h-4" />
          <span>Testimonials ({testimonials.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'users' ? 'bg-amber-500 text-black font-bold' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Patrons & Users ({users.length})</span>
        </button>
      </div>

      {/* 1. PHOTOS TAB */}
      {activeTab === 'photos' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-cinzel text-white">Photograph Database</h3>
            <button
              onClick={() => handleOpenPhotoModal()}
              className="px-4 py-2.5 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Photograph</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="group relative rounded-2xl overflow-hidden glass-panel border border-neutral-800 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-neutral-950">
                    <img
                      src={photo.image}
                      alt={photo.title}
                      className="w-full h-full object-cover"
                    />
                    {photo.featured && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-amber-500 text-black text-[10px] font-bold">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="p-4 space-y-1.5">
                    <span className="text-[10px] text-amber-400 uppercase font-bold tracking-wider">
                      {photo.categoryName}
                    </span>
                    <h4 className="text-sm font-bold font-cinzel text-white truncate">
                      {photo.title}
                    </h4>
                    {photo.location && (
                      <p className="text-[11px] text-neutral-400 truncate flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-neutral-500" />
                        {photo.location}
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-4 pt-0 flex items-center justify-between border-t border-neutral-800/80 mt-2">
                  <button
                    onClick={() => onSelectPhoto(photo)}
                    className="p-2 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white"
                    title="View Lightbox"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenPhotoModal(photo)}
                      className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-amber-300 text-xs font-semibold flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => handleDeletePhoto(photo.id)}
                      className="p-1.5 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white"
                      title="Delete photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. BOOKINGS TAB */}
      {activeTab === 'bookings' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-cinzel text-white">Client Booking Queue</h3>
          </div>

          <div className="space-y-4">
            {bookings.map((b) => (
              <div
                key={b.id}
                className="glass-panel p-6 rounded-2xl border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-neutral-400">#{b.id}</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                      {b.serviceTitle}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      b.status === 'Confirmed' ? 'bg-emerald-500/20 text-emerald-300' :
                      b.status === 'Completed' ? 'bg-sky-500/20 text-sky-300' :
                      b.status === 'Cancelled' ? 'bg-rose-500/20 text-rose-300' :
                      'bg-amber-500/20 text-amber-300'
                    }`}>
                      {b.status}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold font-cinzel text-white">
                    {b.name} <span className="text-xs font-normal text-neutral-400 font-sans">({b.email} • {b.phone})</span>
                  </h4>

                  <p className="text-xs text-neutral-300 flex items-center gap-4">
                    <span>📅 Event Date: <strong>{b.eventDate}</strong></span>
                    <span>📍 Location: <strong>{b.location}</strong></span>
                    <span>💰 Est. Price: <strong>${b.estimatedPrice?.toLocaleString()}</strong></span>
                  </p>

                  {b.message && (
                    <p className="text-xs text-neutral-400 italic bg-neutral-900/80 p-2.5 rounded-xl">
                      "{b.message}"
                    </p>
                  )}

                  {b.adminNotes && (
                    <p className="text-xs text-amber-300 bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                      <strong>Admin Note:</strong> {b.adminNotes}
                    </p>
                  )}
                </div>

                {/* Status Action Buttons */}
                <div className="flex flex-wrap md:flex-col gap-2 shrink-0">
                  <button
                    onClick={() => handleUpdateBookingStatus(b.id, 'Confirmed')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 text-xs font-semibold"
                  >
                    Confirm Booking
                  </button>
                  <button
                    onClick={() => handleUpdateBookingStatus(b.id, 'Completed')}
                    className="px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/30 text-xs font-semibold"
                  >
                    Mark Completed
                  </button>
                  <button
                    onClick={() => handleUpdateBookingStatus(b.id, 'Cancelled')}
                    className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-rose-500/20 text-neutral-400 hover:text-rose-300 text-xs font-semibold"
                  >
                    Cancel Booking
                  </button>
                  <button
                    onClick={() => handleDeleteBooking(b.id)}
                    className="px-3 py-1 rounded-lg text-rose-400 hover:bg-rose-500/10 text-xs"
                  >
                    Delete Record
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. MESSAGES TAB */}
      {activeTab === 'messages' && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold font-cinzel text-white">Contact & Inquiry Inbox</h3>
          <div className="space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`p-6 rounded-2xl glass-panel border transition-all ${
                  m.isRead ? 'border-neutral-800 opacity-80' : 'border-amber-500/40 bg-neutral-900/90'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h4 className="text-base font-bold text-white font-cinzel">{m.subject}</h4>
                    <p className="text-xs text-neutral-400">
                      From: <strong className="text-neutral-200">{m.name}</strong> ({m.email} {m.phone ? `• ${m.phone}` : ''})
                    </p>
                  </div>
                  <span className="text-[11px] text-neutral-500">
                    {new Date(m.createdAt).toLocaleString()}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed bg-neutral-950/60 p-4 rounded-xl mb-4">
                  {m.message}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-neutral-800">
                  <div className="flex items-center gap-2">
                    {!m.isRead ? (
                      <button
                        onClick={() => handleMarkMessageRead(m.id)}
                        className="px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 text-xs font-semibold hover:bg-amber-500/30"
                      >
                        Mark as Read
                      </button>
                    ) : (
                      <span className="text-xs text-neutral-500 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Read
                      </span>
                    )}

                    <button
                      onClick={() => handleReplyMessage(m.id)}
                      className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold"
                    >
                      Record Studio Reply
                    </button>
                  </div>

                  <button
                    onClick={() => handleDeleteMessage(m.id)}
                    className="text-rose-400 hover:text-rose-300 p-1.5 text-xs"
                    title="Delete message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. CATEGORIES TAB */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-cinzel text-white">Photography Categories</h3>
            <button
              onClick={() => setCatModalOpen(true)}
              className="px-4 py-2.5 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>New Category</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="glass-panel rounded-2xl overflow-hidden border border-neutral-800 p-5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold font-cinzel text-white">{cat.name}</h4>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold">
                      {cat.photoCount || 0} photos
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 line-clamp-2">{cat.description}</p>
                </div>

                <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs mt-4">
                  <span className="font-mono text-neutral-500">slug: {cat.slug}</span>
                  <button
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="text-rose-400 hover:text-rose-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. TESTIMONIALS TAB */}
      {activeTab === 'testimonials' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-cinzel text-white">Client Reviews & Testimonials</h3>
            <button
              onClick={() => setTestModalOpen(true)}
              className="px-4 py-2.5 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Testimonial</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="p-6 rounded-2xl glass-panel border border-neutral-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <button onClick={() => handleDeleteTestimonial(t.id)} className="text-rose-400 hover:text-rose-300">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs italic text-neutral-300 leading-relaxed">"{t.message}"</p>
                <div className="flex items-center gap-3 pt-2">
                  <img src={t.image} alt={t.name} className="w-8 h-8 rounded-full object-cover border border-amber-400/40" />
                  <div>
                    <h5 className="text-xs font-bold font-cinzel text-white">{t.name}</h5>
                    <p className="text-[10px] text-neutral-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. USERS TAB */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold font-cinzel text-white">Registered Studio Patrons</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {users.map((u) => (
              <div key={u.id} className="p-6 rounded-2xl glass-panel border border-neutral-800 flex items-center gap-4">
                <img
                  src={u.profile.profileImage}
                  alt={u.fullName}
                  className="w-14 h-14 rounded-2xl object-cover border border-amber-400/30"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-bold font-cinzel text-white">{u.fullName}</h4>
                    {u.isAdmin && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                        Admin
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-neutral-400 font-mono">{u.email}</p>
                  <p className="text-xs text-neutral-500">@{u.username} • Joined {new Date(u.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Photo Add/Edit Modal */}
      {photoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="max-w-lg w-full glass-panel border border-amber-500/40 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
            <h3 className="text-xl font-bold font-cinzel text-white">
              {editingPhoto ? 'Edit Photograph Record' : 'Upload & Add New Photograph'}
            </h3>

            <form onSubmit={handleSavePhoto} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Photograph Title *
                </label>
                <input
                  type="text"
                  value={photoForm.title}
                  onChange={(e) => setPhotoForm({ ...photoForm, title: e.target.value })}
                  placeholder="e.g. Tuscan Sunrise Nuptials"
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-amber-500/60 text-xs text-white"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                  High-Resolution Image URL *
                </label>
                <input
                  type="url"
                  value={photoForm.image}
                  onChange={(e) => setPhotoForm({ ...photoForm, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-amber-500/60 text-xs text-white"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Category *
                </label>
                <select
                  value={photoForm.categoryId}
                  onChange={(e) => setPhotoForm({ ...photoForm, categoryId: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-amber-500/60 text-xs text-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                    Location
                  </label>
                  <input
                    type="text"
                    value={photoForm.location}
                    onChange={(e) => setPhotoForm({ ...photoForm, location: e.target.value })}
                    placeholder="e.g. Florence, Italy"
                    className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                    Camera & Lens Gear
                  </label>
                  <input
                    type="text"
                    value={photoForm.cameraGear}
                    onChange={(e) => setPhotoForm({ ...photoForm, cameraGear: e.target.value })}
                    placeholder="e.g. Hasselblad 100c"
                    className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300">
                  Description / Artistic Notes
                </label>
                <textarea
                  rows={2}
                  value={photoForm.description}
                  onChange={(e) => setPhotoForm({ ...photoForm, description: e.target.value })}
                  placeholder="Lighting setup, mood, emotional context..."
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white resize-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="featured-check"
                  checked={photoForm.featured}
                  onChange={(e) => setPhotoForm({ ...photoForm, featured: e.target.checked })}
                  className="rounded text-amber-500"
                />
                <label htmlFor="featured-check" className="text-xs text-neutral-300 cursor-pointer">
                  Feature this photograph on Home Page showcase
                </label>
              </div>

              <div className="flex items-center gap-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider"
                >
                  Save Photo
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoModalOpen(false)}
                  className="px-5 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs text-neutral-300 font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {catModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="max-w-md w-full glass-panel border border-amber-500/40 rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-xl font-bold font-cinzel text-white">Create New Category</h3>
            <form onSubmit={handleSaveCategory} className="space-y-3">
              <div>
                <label className="block text-xs text-neutral-300 font-bold mb-1">Category Name *</label>
                <input
                  type="text"
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  placeholder="e.g. Architectural & Interiors"
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-neutral-300 font-bold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={catForm.description}
                  onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button type="submit" className="flex-1 py-2.5 rounded-xl gold-btn text-xs font-bold">
                  Create Category
                </button>
                <button
                  type="button"
                  onClick={() => setCatModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-neutral-800 text-neutral-300 text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Testimonial Modal */}
      {testModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="max-w-md w-full glass-panel border border-amber-500/40 rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-xl font-bold font-cinzel text-white">Add Client Testimonial</h3>
            <form onSubmit={handleSaveTestimonial} className="space-y-3">
              <div>
                <label className="block text-xs text-neutral-300 font-bold mb-1">Client Name *</label>
                <input
                  type="text"
                  value={testForm.name}
                  onChange={(e) => setTestForm({ ...testForm, name: e.target.value })}
                  placeholder="e.g. Samantha & Liam"
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-xs text-neutral-300 font-bold mb-1">Role / Event</label>
                <input
                  type="text"
                  value={testForm.role}
                  onChange={(e) => setTestForm({ ...testForm, role: e.target.value })}
                  placeholder="e.g. Lake Como Wedding Couple"
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-neutral-300 font-bold mb-1">Client Quote *</label>
                <textarea
                  rows={3}
                  value={testForm.message}
                  onChange={(e) => setTestForm({ ...testForm, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-white"
                  required
                />
              </div>
              <div className="flex items-center gap-3 pt-2">
                <button type="submit" className="flex-1 py-2.5 rounded-xl gold-btn text-xs font-bold">
                  Save Testimonial
                </button>
                <button
                  type="button"
                  onClick={() => setTestModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-neutral-800 text-neutral-300 text-xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
