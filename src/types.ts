export type CategorySlug = 
  | 'wedding' 
  | 'portrait' 
  | 'event' 
  | 'fashion' 
  | 'product' 
  | 'pre-wedding' 
  | string;

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  coverImage?: string;
  photoCount?: number;
}

export interface Photo {
  id: string;
  title: string;
  image: string;
  categoryId: string;
  categoryName?: string;
  description: string;
  featured: boolean;
  aspectRatio?: 'tall' | 'wide' | 'square';
  cameraGear?: string;
  location?: string;
  createdAt: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  image: string;
  description: string;
  price: number;
  features: string[];
  duration?: string;
  deliverables?: string;
  createdAt: string;
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface Booking {
  id: string;
  userId?: string;
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  serviceId: string;
  serviceTitle: string;
  location: string;
  message: string;
  estimatedPrice?: number;
  status: BookingStatus;
  adminNotes?: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  image: string;
  message: string;
  rating: number;
  eventDate?: string;
  category?: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  isRead: boolean;
  repliedAt?: string;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  userId: string;
  profileImage: string;
  phone: string;
  bio: string;
  location: string;
  instagram?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  isAdmin: boolean;
  profile: UserProfile;
  createdAt: string;
}

export interface Favorite {
  id: string;
  userId: string;
  photoId: string;
  createdAt: string;
}
