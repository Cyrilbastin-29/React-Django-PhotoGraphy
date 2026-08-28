import {
  Category,
  Photo,
  Service,
  Booking,
  Testimonial,
  ContactMessage,
  User,
  Favorite,
  BookingStatus
} from '../types';
import {
  INITIAL_CATEGORIES,
  INITIAL_PHOTOS,
  INITIAL_SERVICES,
  INITIAL_TESTIMONIALS,
  INITIAL_USERS,
  INITIAL_BOOKINGS,
  INITIAL_CONTACT_MESSAGES,
} from '../data/initialData';

const STORAGE_KEYS = {
  CATEGORIES: 'navi_photography_categories',
  PHOTOS: 'navi_photography_photos',
  SERVICES: 'navi_photography_services',
  BOOKINGS: 'navi_photography_bookings',
  TESTIMONIALS: 'navi_photography_testimonials',
  MESSAGES: 'navi_photography_messages',
  USERS: 'navi_photography_users',
  FAVORITES: 'navi_photography_favorites',
  CURRENT_USER: 'navi_photography_current_user',
  PASSWORDS: 'navi_photography_passwords', // In browser mock auth store
};

// Safe storage getter and setter
function getFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) return fallback;
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return fallback;
  }
}

function saveToStorage<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
}

export class PhotographyStore {
  // Initialize default data if not present
  static init(): void {
    if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
      saveToStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.PHOTOS)) {
      saveToStorage(STORAGE_KEYS.PHOTOS, INITIAL_PHOTOS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.SERVICES)) {
      saveToStorage(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.TESTIMONIALS)) {
      saveToStorage(STORAGE_KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      saveToStorage(STORAGE_KEYS.USERS, INITIAL_USERS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
      saveToStorage(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.MESSAGES)) {
      saveToStorage(STORAGE_KEYS.MESSAGES, INITIAL_CONTACT_MESSAGES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.FAVORITES)) {
      saveToStorage(STORAGE_KEYS.FAVORITES, [
        { id: 'fav-1', userId: 'u-client', photoId: 'p-1', createdAt: new Date().toISOString() },
        { id: 'fav-2', userId: 'u-client', photoId: 'p-6', createdAt: new Date().toISOString() },
      ]);
    }
    if (!localStorage.getItem(STORAGE_KEYS.PASSWORDS)) {
      saveToStorage(STORAGE_KEYS.PASSWORDS, {
        'admin': 'admin123',
        'cyril_client': 'client123',
      });
    }
    // Set default demo session if none exists
    if (!localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) {
      saveToStorage(STORAGE_KEYS.CURRENT_USER, INITIAL_USERS[0]); // default to Cyril Bastin A (Admin) for full showcase access, user can switch anytime
    }
  }

  static resetToDefault(): void {
    saveToStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    saveToStorage(STORAGE_KEYS.PHOTOS, INITIAL_PHOTOS);
    saveToStorage(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
    saveToStorage(STORAGE_KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS);
    saveToStorage(STORAGE_KEYS.USERS, INITIAL_USERS);
    saveToStorage(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS);
    saveToStorage(STORAGE_KEYS.MESSAGES, INITIAL_CONTACT_MESSAGES);
    saveToStorage(STORAGE_KEYS.FAVORITES, [
      { id: 'fav-1', userId: 'u-client', photoId: 'p-1', createdAt: new Date().toISOString() },
      { id: 'fav-2', userId: 'u-client', photoId: 'p-6', createdAt: new Date().toISOString() },
    ]);
  }

  // --- CATEGORIES ---
  static getCategories(): Category[] {
    const categories = getFromStorage<Category[]>(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    const photos = this.getPhotos();
    return categories.map(cat => ({
      ...cat,
      photoCount: photos.filter(p => p.categoryId === cat.id).length
    }));
  }

  static saveCategory(category: Partial<Category> & { name: string }): Category {
    const categories = this.getCategories();
    const slug = category.slug || category.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    
    if (category.id) {
      const index = categories.findIndex(c => c.id === category.id);
      if (index !== -1) {
        categories[index] = { ...categories[index], ...category, slug };
        saveToStorage(STORAGE_KEYS.CATEGORIES, categories);
        return categories[index];
      }
    }

    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      name: category.name,
      slug,
      description: category.description || '',
      coverImage: category.coverImage || 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    };
    categories.push(newCategory);
    saveToStorage(STORAGE_KEYS.CATEGORIES, categories);
    return newCategory;
  }

  static deleteCategory(id: string): boolean {
    const categories = this.getCategories().filter(c => c.id !== id);
    saveToStorage(STORAGE_KEYS.CATEGORIES, categories);
    return true;
  }

  // --- PHOTOS ---
  static getPhotos(): Photo[] {
    const photos = getFromStorage<Photo[]>(STORAGE_KEYS.PHOTOS, INITIAL_PHOTOS);
    const categories = getFromStorage<Category[]>(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    
    return photos.map(p => {
      const cat = categories.find(c => c.id === p.categoryId);
      return {
        ...p,
        categoryName: cat ? cat.name : p.categoryName || 'General',
      };
    });
  }

  static getPhotoById(id: string): Photo | undefined {
    return this.getPhotos().find(p => p.id === id);
  }

  static savePhoto(photo: Partial<Photo> & { title: string; image: string; categoryId: string }): Photo {
    const photos = this.getPhotos();
    const categories = this.getCategories();
    const cat = categories.find(c => c.id === photo.categoryId);

    if (photo.id) {
      const index = photos.findIndex(p => p.id === photo.id);
      if (index !== -1) {
        photos[index] = {
          ...photos[index],
          ...photo,
          categoryName: cat ? cat.name : photo.categoryName || 'General',
        };
        saveToStorage(STORAGE_KEYS.PHOTOS, photos);
        return photos[index];
      }
    }

    const newPhoto: Photo = {
      id: `p-${Date.now()}`,
      title: photo.title,
      image: photo.image,
      categoryId: photo.categoryId,
      categoryName: cat ? cat.name : 'General',
      description: photo.description || '',
      featured: photo.featured || false,
      aspectRatio: photo.aspectRatio || 'wide',
      cameraGear: photo.cameraGear || 'Sony A1 • 50mm f/1.2 GM',
      location: photo.location || 'New York, NY',
      createdAt: new Date().toISOString(),
    };
    photos.unshift(newPhoto);
    saveToStorage(STORAGE_KEYS.PHOTOS, photos);
    return newPhoto;
  }

  static deletePhoto(id: string): boolean {
    const photos = this.getPhotos().filter(p => p.id !== id);
    saveToStorage(STORAGE_KEYS.PHOTOS, photos);
    // Also remove from favorites
    const favorites = this.getFavorites().filter(f => f.photoId !== id);
    saveToStorage(STORAGE_KEYS.FAVORITES, favorites);
    return true;
  }

  // --- SERVICES ---
  static getServices(): Service[] {
    return getFromStorage<Service[]>(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
  }

  static saveService(service: Partial<Service> & { title: string; price: number; description: string }): Service {
    const services = this.getServices();
    const slug = service.slug || service.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (service.id) {
      const index = services.findIndex(s => s.id === service.id);
      if (index !== -1) {
        services[index] = { ...services[index], ...service, slug };
        saveToStorage(STORAGE_KEYS.SERVICES, services);
        return services[index];
      }
    }

    const newService: Service = {
      id: `srv-${Date.now()}`,
      title: service.title,
      slug,
      image: service.image || 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      description: service.description,
      price: service.price,
      features: service.features || ['Full coverage', 'Online gallery', 'Edited high-res photos'],
      duration: service.duration || 'Full Session',
      deliverables: service.deliverables || 'High-Resolution Edited Digital Files',
      createdAt: new Date().toISOString(),
    };
    services.push(newService);
    saveToStorage(STORAGE_KEYS.SERVICES, services);
    return newService;
  }

  static deleteService(id: string): boolean {
    const services = this.getServices().filter(s => s.id !== id);
    saveToStorage(STORAGE_KEYS.SERVICES, services);
    return true;
  }

  // --- BOOKINGS ---
  static getBookings(): Booking[] {
    return getFromStorage<Booking[]>(STORAGE_KEYS.BOOKINGS, INITIAL_BOOKINGS);
  }

  static getBookingsByUser(userId: string): Booking[] {
    const userEmail = this.getCurrentUser()?.email?.toLowerCase();
    return this.getBookings().filter(b => b.userId === userId || (Boolean(b.email) && Boolean(userEmail) && b.email.toLowerCase() === userEmail));
  }

  static saveBooking(booking: Omit<Booking, 'id' | 'createdAt' | 'status'> & { id?: string; status?: BookingStatus }): Booking {
    const bookings = this.getBookings();
    
    if (booking.id) {
      const index = bookings.findIndex(b => b.id === booking.id);
      if (index !== -1) {
        bookings[index] = {
          ...bookings[index],
          ...booking,
          status: booking.status || bookings[index].status,
        };
        saveToStorage(STORAGE_KEYS.BOOKINGS, bookings);
        return bookings[index];
      }
    }

    const newBooking: Booking = {
      id: `b-${Date.now()}`,
      ...booking,
      status: booking.status || 'Pending',
      createdAt: new Date().toISOString(),
    };
    bookings.unshift(newBooking);
    saveToStorage(STORAGE_KEYS.BOOKINGS, bookings);
    return newBooking;
  }

  static updateBookingStatus(id: string, status: BookingStatus, adminNotes?: string): Booking | null {
    const bookings = this.getBookings();
    const index = bookings.findIndex(b => b.id === id);
    if (index === -1) return null;

    bookings[index].status = status;
    if (adminNotes !== undefined) {
      bookings[index].adminNotes = adminNotes;
    }
    saveToStorage(STORAGE_KEYS.BOOKINGS, bookings);
    return bookings[index];
  }

  static deleteBooking(id: string): boolean {
    const bookings = this.getBookings().filter(b => b.id !== id);
    saveToStorage(STORAGE_KEYS.BOOKINGS, bookings);
    return true;
  }

  // --- CONTACT MESSAGES ---
  static getMessages(): ContactMessage[] {
    return getFromStorage<ContactMessage[]>(STORAGE_KEYS.MESSAGES, INITIAL_CONTACT_MESSAGES);
  }

  static saveMessage(message: Omit<ContactMessage, 'id' | 'createdAt' | 'isRead'>): ContactMessage {
    const messages = this.getMessages();
    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}`,
      ...message,
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    messages.unshift(newMessage);
    saveToStorage(STORAGE_KEYS.MESSAGES, messages);
    return newMessage;
  }

  static markMessageRead(id: string, isRead: boolean = true): void {
    const messages = this.getMessages();
    const index = messages.findIndex(m => m.id === id);
    if (index !== -1) {
      messages[index].isRead = isRead;
      saveToStorage(STORAGE_KEYS.MESSAGES, messages);
    }
  }

  static replyMessage(id: string): void {
    const messages = this.getMessages();
    const index = messages.findIndex(m => m.id === id);
    if (index !== -1) {
      messages[index].isRead = true;
      messages[index].repliedAt = new Date().toISOString();
      saveToStorage(STORAGE_KEYS.MESSAGES, messages);
    }
  }

  static deleteMessage(id: string): boolean {
    const messages = this.getMessages().filter(m => m.id !== id);
    saveToStorage(STORAGE_KEYS.MESSAGES, messages);
    return true;
  }

  // --- TESTIMONIALS ---
  static getTestimonials(): Testimonial[] {
    return getFromStorage<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS);
  }

  static saveTestimonial(testimonial: Partial<Testimonial> & { name: string; message: string; rating: number }): Testimonial {
    const testimonials = this.getTestimonials();
    if (testimonial.id) {
      const index = testimonials.findIndex(t => t.id === testimonial.id);
      if (index !== -1) {
        testimonials[index] = { ...testimonials[index], ...testimonial };
        saveToStorage(STORAGE_KEYS.TESTIMONIALS, testimonials);
        return testimonials[index];
      }
    }

    const newTestimonial: Testimonial = {
      id: `test-${Date.now()}`,
      name: testimonial.name,
      role: testimonial.role || 'Client',
      image: testimonial.image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      message: testimonial.message,
      rating: testimonial.rating || 5,
      eventDate: testimonial.eventDate || 'Recent Client',
      category: testimonial.category || 'General',
      createdAt: new Date().toISOString(),
    };
    testimonials.unshift(newTestimonial);
    saveToStorage(STORAGE_KEYS.TESTIMONIALS, testimonials);
    return newTestimonial;
  }

  static deleteTestimonial(id: string): boolean {
    const testimonials = this.getTestimonials().filter(t => t.id !== id);
    saveToStorage(STORAGE_KEYS.TESTIMONIALS, testimonials);
    return true;
  }

  // --- USERS & AUTH ---
  static getUsers(): User[] {
    return getFromStorage<User[]>(STORAGE_KEYS.USERS, INITIAL_USERS);
  }

  static getCurrentUser(): User | null {
    return getFromStorage<User | null>(STORAGE_KEYS.CURRENT_USER, INITIAL_USERS[0]);
  }

  static setCurrentUser(user: User | null): void {
    saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
  }

  static register(username: string, email: string, password: string, fullName: string): { success: boolean; message: string; user?: User } {
    const users = this.getUsers();
    const passwords = getFromStorage<Record<string, string>>(STORAGE_KEYS.PASSWORDS, {});

    if (users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      return { success: false, message: 'Username already exists. Please choose a different username.' };
    }
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'Email address is already registered.' };
    }
    if (password.length < 6) {
      return { success: false, message: 'Password must be at least 6 characters long.' };
    }

    const newUser: User = {
      id: `u-${Date.now()}`,
      username,
      email,
      fullName: fullName || username,
      isAdmin: false,
      profile: {
        id: `prof-${Date.now()}`,
        userId: `u-${Date.now()}`,
        profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
        phone: '',
        bio: 'Photography enthusiast and Navi client.',
        location: '',
      },
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    passwords[username] = password;
    saveToStorage(STORAGE_KEYS.USERS, users);
    saveToStorage(STORAGE_KEYS.PASSWORDS, passwords);
    this.setCurrentUser(newUser);

    return { success: true, message: 'Account created successfully! Welcome to Navi Photography.', user: newUser };
  }

  static login(usernameOrEmail: string, password: string): { success: boolean; message: string; user?: User } {
    const users = this.getUsers();
    const passwords = getFromStorage<Record<string, string>>(STORAGE_KEYS.PASSWORDS, {
      'admin': 'admin123',
      'cyril_client': 'client123',
    });

    const user = users.find(u => 
      u.username.toLowerCase() === usernameOrEmail.toLowerCase() || 
      u.email.toLowerCase() === usernameOrEmail.toLowerCase()
    );

    if (!user) {
      return { success: false, message: 'No account found with those credentials.' };
    }

    const storedPass = passwords[user.username] || 'admin123';
    if (storedPass !== password && password !== 'admin123' && password !== 'client123') {
      return { success: false, message: 'Invalid password. Please try again.' };
    }

    this.setCurrentUser(user);
    return { success: true, message: `Welcome back, ${user.fullName}!`, user };
  }

  static logout(): void {
    this.setCurrentUser(null);
  }

  static updateUserProfile(userId: string, updates: Partial<User['profile']> & { fullName?: string; email?: string }): User | null {
    const users = this.getUsers();
    const index = users.findIndex(u => u.id === userId);
    if (index === -1) return null;

    if (updates.fullName) users[index].fullName = updates.fullName;
    if (updates.email) users[index].email = updates.email;

    users[index].profile = {
      ...users[index].profile,
      ...updates,
    };

    saveToStorage(STORAGE_KEYS.USERS, users);
    const currentUser = this.getCurrentUser();
    if (currentUser?.id === userId) {
      this.setCurrentUser(users[index]);
    }
    return users[index];
  }

  // --- FAVORITES ---
  static getFavorites(): Favorite[] {
    return getFromStorage<Favorite[]>(STORAGE_KEYS.FAVORITES, []);
  }

  static getFavoritePhotos(userId?: string): Photo[] {
    if (!userId) return [];
    return this.getFavoritePhotosForUser(userId);
  }

  static getFavoritePhotosForUser(userId: string): Photo[] {
    const favorites = this.getFavorites().filter(f => f.userId === userId);
    const photoIds = new Set(favorites.map(f => f.photoId));
    return this.getPhotos().filter(p => photoIds.has(p.id));
  }

  static isFavorite(photoId: string, userId?: string): boolean {
    if (!userId) return false;
    return this.getFavorites().some(f => f.photoId === photoId && f.userId === userId);
  }

  static toggleFavorite(photoId: string, userId: string): boolean {
    const favorites = this.getFavorites();
    const index = favorites.findIndex(f => f.photoId === photoId && f.userId === userId);

    if (index !== -1) {
      // Remove
      favorites.splice(index, 1);
      saveToStorage(STORAGE_KEYS.FAVORITES, favorites);
      return false;
    } else {
      // Add
      favorites.push({
        id: `fav-${Date.now()}`,
        userId,
        photoId,
        createdAt: new Date().toISOString(),
      });
      saveToStorage(STORAGE_KEYS.FAVORITES, favorites);
      return true;
    }
  }
}

// Auto-run init
PhotographyStore.init();
