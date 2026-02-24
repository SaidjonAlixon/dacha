// Dacha Types
export interface Dacha {
  id: string;
  title: string;
  description: string;
  location: Location;
  price: number;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  images: string[];
  amenities: Amenity[];
  features: string[];
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  category: DachaCategory;
  host: Host;
  isAvailable: boolean;
  availableDates: DateRange[];
  rules: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface Location {
  city: string;
  region: string;
  address: string;
  distance?: string;
}

export type DachaCategory = 
  | 'mountain' 
  | 'lake' 
  | 'eco' 
  | 'luxury' 
  | 'forest' 
  | 'riverside';

export interface Amenity {
  id: string;
  name: string;
  icon: string;
  category: 'basic' | 'comfort' | 'luxury' | 'entertainment';
}

export interface Host {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  responseTime: string;
  isVerified: boolean;
  phone?: string;
}

export interface DateRange {
  startDate: Date;
  endDate: Date;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: Date;
  dachaId: string;
}

export interface Booking {
  id: string;
  dachaId: string;
  dachaTitle: string;
  dachaImage: string;
  userId: string;
  checkIn: Date;
  checkOut: Date;
  guests: number;
  totalPrice: number;
  discount: number;
  finalPrice: number;
  status: BookingStatus;
  paymentMethod: PaymentMethod;
  createdAt: Date;
  daysUntilCheckIn?: number;
}

export type BookingStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'cancelled' 
  | 'completed';

export type PaymentMethod = 
  | 'click' 
  | 'payme' 
  | 'uzum' 
  | 'card' 
  | 'cash';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: string;
  isHost: boolean;
  favorites: string[];
  bookings: Booking[];
}

export interface SearchFilters {
  location?: string;
  checkIn?: Date;
  checkOut?: Date;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  amenities?: string[];
  minRating?: number;
  category?: DachaCategory;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  code: string;
  discountPercent: number;
  discountAmount?: number;
  validFrom: Date;
  validTo: Date;
  image: string;
  isActive: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: Date;
  category: string;
  readTime: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  count: number;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}
