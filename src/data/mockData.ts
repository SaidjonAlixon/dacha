import type { 
  Dacha, 
  Category, 
  Review, 
  Promotion, 
  BlogPost, 
  Feature,
  Amenity,
  Booking 
} from '@/types';

// Categories
export const categories: Category[] = [
  {
    id: '1',
    name: "Tog' dachalari",
    icon: 'Mountain',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400',
    count: 45
  },
  {
    id: '2',
    name: 'Sovuq dachalar',
    icon: 'Waves',
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=400',
    count: 32
  },
  {
    id: '3',
    name: 'Eco dachalar',
    icon: 'Leaf',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
    count: 28
  },
  {
    id: '4',
    name: 'Luxe dachalar',
    icon: 'Crown',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400',
    count: 15
  },
  {
    id: '5',
    name: 'O\'rmon dachalari',
    icon: 'Trees',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=400',
    count: 38
  },
  {
    id: '6',
    name: 'Daryo bo\'yi',
    icon: 'Fish',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    count: 22
  }
];

// Amenities
export const amenities: Amenity[] = [
  { id: '1', name: 'Wi-Fi', icon: 'Wifi', category: 'basic' },
  { id: '2', name: 'Basseyn', icon: 'Waves', category: 'comfort' },
  { id: '3', name: 'BBQ', icon: 'Flame', category: 'entertainment' },
  { id: '4', name: 'Sauna', icon: 'Thermometer', category: 'luxury' },
  { id: '5', name: 'Konditsioner', icon: 'Wind', category: 'basic' },
  { id: '6', name: 'TV', icon: 'Tv', category: 'basic' },
  { id: '7', name: 'Muzlatgich', icon: 'Refrigerator', category: 'basic' },
  { id: '8', name: 'Kir yuvish', icon: 'Shirt', category: 'comfort' },
  { id: '9', name: 'Kamera', icon: 'Video', category: 'basic' },
  { id: '10', name: 'Konditsioner', icon: 'Snowflake', category: 'comfort' },
  { id: '11', name: 'Sport zali', icon: 'Dumbbell', category: 'luxury' },
  { id: '12', name: 'Stol tennis', icon: 'Table2', category: 'entertainment' },
  { id: '13', name: 'Karaoke', icon: 'Mic', category: 'entertainment' },
  { id: '14', name: 'Bilyard', icon: 'CircleDot', category: 'entertainment' },
  { id: '15', name: 'Jacuzzi', icon: 'Bath', category: 'luxury' }
];

// Dachas
export const dachas: Dacha[] = [
  {
    id: '1',
    title: "Tog' dachasi 'Alpine'",
    description: "Zamonaviy dizayndagi tog' dachasi. Ajoyib manzara, toza havo va to'liq qulaylik. Oilaviy dam olish uchun ideal joy. 4 yotoq xonasi, 2 hammom, zamonaviy oshxona va katta terrasa.",
    location: {
      city: 'Chimgan',
      region: 'Toshkent viloyati',
      address: 'Chimgan tog\'lari, 12-km',
      distance: '120 km'
    },
    price: 1200000,
    pricePerNight: 1200000,
    rating: 4.9,
    reviewCount: 128,
    images: [
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800',
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'
    ],
    amenities: [amenities[0], amenities[1], amenities[2], amenities[4], amenities[5], amenities[6]],
    features: ['Tog\' manzarasi', 'Katta terrasa', 'Zamonaviy interyer', 'Avtoturargoh'],
    maxGuests: 8,
    bedrooms: 4,
    bathrooms: 2,
    category: 'mountain',
    host: {
      id: 'h1',
      name: 'Azizbek Rahimov',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      rating: 4.8,
      responseTime: '1 soat ichida',
      isVerified: true,
      phone: '+998 90 123 45 67'
    },
    isAvailable: true,
    availableDates: [],
    rules: ['13:00 dan kelish', '12:00 gacha ketish', 'Uy hayvonlari taqiqlanadi', 'Tungi jimlik 22:00 dan'],
    coordinates: { lat: 41.4861, lng: 70.0563 }
  },
  {
    id: '2',
    title: "Ko'l bo'yi 'Serenity'",
    description: "Go'zal ko'l bo'yida joylashgan premium dacha. Xususiy plyaj, suv sport turlari va ajoyib dam olish imkoniyati.",
    location: {
      city: 'Charvak',
      region: 'Toshkent viloyati',
      address: 'Charvak suv ombori, 5-km',
      distance: '85 km'
    },
    price: 1800000,
    pricePerNight: 1800000,
    rating: 4.8,
    reviewCount: 96,
    images: [
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800'
    ],
    amenities: [amenities[0], amenities[1], amenities[2], amenities[3], amenities[7], amenities[14]],
    features: ['Xususiy plyaj', 'Ko\'l manzarasi', 'Suzish havzasi', 'Sport anjomlari'],
    maxGuests: 10,
    bedrooms: 5,
    bathrooms: 3,
    category: 'lake',
    host: {
      id: 'h2',
      name: 'Malika Karimova',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      rating: 4.9,
      responseTime: '30 daqiqa ichida',
      isVerified: true,
      phone: '+998 91 234 56 78'
    },
    isAvailable: true,
    availableDates: [],
    rules: ['14:00 dan kelish', '12:00 gacha ketish', 'Tashqi mehmonlar kelishi mumkin', 'Partiya taqiqlanadi'],
    coordinates: { lat: 41.6383, lng: 70.0167 }
  },
  {
    id: '3',
    title: "Eco dacha 'Green Valley'",
    description: "Ekologik toza hududda joylashgan, quyosh energiyasidan foydalanuvchi zamonaviy eco-dacha.",
    location: {
      city: 'Bog\'iston',
      region: 'Toshkent viloyati',
      address: 'Bog\'iston qishlog\'i',
      distance: '65 km'
    },
    price: 800000,
    pricePerNight: 800000,
    rating: 4.7,
    reviewCount: 64,
    images: [
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800',
      'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800'
    ],
    amenities: [amenities[0], amenities[2], amenities[4], amenities[6], amenities[9]],
    features: ['Quyosh paneli', 'Ekologik toza', 'Organik bog\'', 'Velosipedlar'],
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 2,
    category: 'eco',
    host: {
      id: 'h3',
      name: 'Dilshod Tursunov',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
      rating: 4.6,
      responseTime: '2 soat ichida',
      isVerified: true,
      phone: '+998 93 345 67 89'
    },
    isAvailable: true,
    availableDates: [],
    rules: ['15:00 dan kelish', '11:00 gacha ketish', 'Ekologik qoidalar', 'Chiqindilarni ajratish'],
    coordinates: { lat: 41.5833, lng: 69.7500 }
  },
  {
    id: '4',
    title: "Luxury villa 'Royal'",
    description: "Premium segmentdagi hashamatli villa. Xususiy xizmatkor, chet ellik oshpaz va barcha qulayliklar.",
    location: {
      city: 'Zomin',
      region: 'Jizzax viloyati',
      address: 'Zomin tog\'lari',
      distance: '200 km'
    },
    price: 3500000,
    pricePerNight: 3500000,
    rating: 5.0,
    reviewCount: 42,
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800'
    ],
    amenities: [amenities[0], amenities[1], amenities[3], amenities[10], amenities[11], amenities[12], amenities[13], amenities[14]],
    features: ['Xususiy xizmatkor', 'Chet ellik oshpaz', 'Kino zali', 'Vino xonasi'],
    maxGuests: 12,
    bedrooms: 6,
    bathrooms: 4,
    category: 'luxury',
    host: {
      id: 'h4',
      name: 'Nodira Azimova',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
      rating: 5.0,
      responseTime: '15 daqiqa ichida',
      isVerified: true,
      phone: '+998 94 456 78 90'
    },
    isAvailable: true,
    availableDates: [],
    rules: ['Kelish vaqti moslashuvchan', 'Xizmat haqi qo\'shiladi', 'Maxsus tadbirlar uchun alohida narx'],
    coordinates: { lat: 39.9000, lng: 68.4000 }
  },
  {
    id: '5',
    title: "O'rmon uyi 'Forest Haven'",
    description: "Qadimiy o'rmon ichida joylashagan romantik yog'och uy. Tabiiy materiallar va issiq atmosfera.",
    location: {
      city: 'Ohangaron',
      region: 'Toshkent viloyati',
      address: 'Ohangaron o\'rmoni',
      distance: '45 km'
    },
    price: 650000,
    pricePerNight: 650000,
    rating: 4.6,
    reviewCount: 87,
    images: [
      'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800',
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800',
      'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800'
    ],
    amenities: [amenities[2], amenities[4], amenities[5], amenities[6]],
    features: ['Yog\'och interyer', 'Kamin', 'O\'rmon manzarasi', 'Piknik maydoni'],
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 1,
    category: 'forest',
    host: {
      id: 'h5',
      name: 'Rustam Xolmatov',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
      rating: 4.5,
      responseTime: '3 soat ichida',
      isVerified: false,
      phone: '+998 95 567 89 01'
    },
    isAvailable: true,
    availableDates: [],
    rules: ['16:00 dan kelish', '10:00 gacha ketish', 'Olov xavfsizligi', 'Chiqindilarni olib ketish'],
    coordinates: { lat: 41.3000, lng: 69.6500 }
  },
  {
    id: '6',
    title: "Daryo bo'yi 'River Retreat'",
    description: "Suv daryosi bo'yida joylashgan, baliq ovlash va dam olish uchun ideal dacha.",
    location: {
      city: 'Bekobod',
      region: 'Toshkent viloyati',
      address: 'Suv daryosi bo\'yi',
      distance: '90 km'
    },
    price: 950000,
    pricePerNight: 950000,
    rating: 4.8,
    reviewCount: 73,
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800',
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800',
      'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800'
    ],
    amenities: [amenities[0], amenities[2], amenities[4], amenities[6], amenities[7]],
    features: ['Baliq ovlash', 'Daryo manzarasi', 'Qayiq', 'Piknik joyi'],
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 2,
    category: 'riverside',
    host: {
      id: 'h6',
      name: 'Gulnora Saidova',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
      rating: 4.7,
      responseTime: '1 soat ichida',
      isVerified: true,
      phone: '+998 96 678 90 12'
    },
    isAvailable: true,
    availableDates: [],
    rules: ['14:00 dan kelish', '12:00 gacha ketish', 'Baliq ovlash litsenziyasi kerak', 'Suv xavfsizligi'],
    coordinates: { lat: 40.2167, lng: 69.2667 }
  }
];

// Reviews
export const reviews: Review[] = [
  {
    id: 'r1',
    userId: 'u1',
    userName: 'Sardor Aliev',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    rating: 5,
    comment: "Ajoyib dacha! Tog' manzarasi ajoyib, xizmat zo'r. Albatta yana kelamiz.",
    date: new Date('2024-01-15'),
    dachaId: '1'
  },
  {
    id: 'r2',
    userId: 'u2',
    userName: 'Nodira Tursunova',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    rating: 5,
    comment: "Oilamiz bilan ajoyib dam oldik. Hamma narsa toza va qulay.",
    date: new Date('2024-01-10'),
    dachaId: '1'
  },
  {
    id: 'r3',
    userId: 'u3',
    userName: 'Jasur Rahimov',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    rating: 4,
    comment: "Yaxshi joy, lekin internet biroz sekin edi. Umuman olganda zo'r.",
    date: new Date('2024-01-05'),
    dachaId: '2'
  },
  {
    id: 'r4',
    userId: 'u4',
    userName: 'Madina Karimova',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    rating: 5,
    comment: "Ko'l manzarasi ajoyib! Basseyn va sauna ham zo'r ishlaydi.",
    date: new Date('2024-01-03'),
    dachaId: '2'
  },
  {
    id: 'r5',
    userId: 'u5',
    userName: 'Bekzod Xolmatov',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
    rating: 5,
    comment: "Eco dacha haqiqatan ham ekologik toza. Havo ajoyib!",
    date: new Date('2023-12-28'),
    dachaId: '3'
  }
];

// Promotions
export const promotions: Promotion[] = [
  {
    id: 'p1',
    title: '"Yozgi zavq" - 20% chegirma',
    description: 'Iyun-avgust oylarida 3 kunlik bron uchun 20% chegirma',
    code: 'SUMMER20',
    discountPercent: 20,
    validFrom: new Date('2024-06-01'),
    validTo: new Date('2024-08-31'),
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    isActive: true
  },
  {
    id: 'p2',
    title: '"7 kun = 6 kun"',
    description: '7 kunga bron qilsangiz, 1 kun bepul!',
    code: '7FOR6',
    discountPercent: 14,
    validFrom: new Date('2024-01-01'),
    validTo: new Date('2024-12-31'),
    image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800',
    isActive: true
  },
  {
    id: 'p3',
    title: '"Birinchilarga" - 15%',
    description: 'Yangi foydalanuvchilar uchun birinchi bron uchun 15% chegirma',
    code: 'WELCOME15',
    discountPercent: 15,
    validFrom: new Date('2024-01-01'),
    validTo: new Date('2024-12-31'),
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
    isActive: true
  }
];

// Blog Posts
export const blogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: "Dachada dam olish uchun 10 ta maslahat",
    excerpt: "Dachada dam olishni yanada yoqimli qilish uchun foydali maslahatlar.",
    content: '',
    image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800',
    author: 'DachaBook jamoasi',
    date: new Date('2024-01-20'),
    category: 'Maslahatlar',
    readTime: 5
  },
  {
    id: 'b2',
    title: "O'zbekistondagi eng yaxshi dam olish joylari",
    excerpt: "2024-yilda albatta tashrif buyurish kerak bo'lgan 5 ta ajoyib joy.",
    content: '',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    author: 'Sayohat eksperti',
    date: new Date('2024-01-15'),
    category: 'Sayohat',
    readTime: 8
  },
  {
    id: 'b3',
    title: "Dachani qanday tanlash kerak?",
    excerpt: "Oila va do'stlar uchun eng mos dachani tanlash bo'yicha qo'llanma.",
    content: '',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800',
    author: 'Mehmonxona menejeri',
    date: new Date('2024-01-10'),
    category: "Qo'llanma",
    readTime: 6
  }
];

// Features
export const features: Feature[] = [
  {
    id: 'f1',
    title: 'Tekshirilgan dachalar',
    description: 'Barcha dachalar bizning mutaxassislar tomonidan tekshirilgan va tasdiqlangan',
    icon: 'ShieldCheck'
  },
  {
    id: 'f2',
    title: '3 klikda bron qilish',
    description: 'Oddiy va tezkor bron qilish jarayoni. Vaqtinchalik band qilish imkoniyati',
    icon: 'Zap'
  },
  {
    id: 'f3',
    title: 'Xavfsiz to\'lov',
    description: 'Barcha to\'lovlar SSL sertifikat bilan himoyalangan. 3D Secure qo\'llab-quvvatlash',
    icon: 'Lock'
  },
  {
    id: 'f4',
    title: '24/7 qo\'llab-quvvatlash',
    description: 'Kun-u tun mijozlarni qo\'llab-quvvatlash xizmati. Har qanday savolga javob',
    icon: 'Headphones'
  }
];

// Bookings
export const bookings: Booking[] = [
  {
    id: 'bk1',
    dachaId: '1',
    dachaTitle: "Tog' dachasi 'Alpine'",
    dachaImage: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=400',
    userId: 'u1',
    checkIn: new Date('2024-02-15'),
    checkOut: new Date('2024-02-20'),
    guests: 4,
    totalPrice: 6000000,
    discount: 300000,
    finalPrice: 5700000,
    status: 'confirmed',
    paymentMethod: 'click',
    createdAt: new Date('2024-01-20'),
    daysUntilCheckIn: 25
  },
  {
    id: 'bk2',
    dachaId: '2',
    dachaTitle: "Ko'l bo'yi 'Serenity'",
    dachaImage: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=400',
    userId: 'u1',
    checkIn: new Date('2023-12-25'),
    checkOut: new Date('2023-12-30'),
    guests: 6,
    totalPrice: 9000000,
    discount: 0,
    finalPrice: 9000000,
    status: 'completed',
    paymentMethod: 'payme',
    createdAt: new Date('2023-12-01')
  }
];

// Helper functions
export const getDachaById = (id: string): Dacha | undefined => {
  return dachas.find(d => d.id === id);
};

export const getReviewsByDachaId = (dachaId: string): Review[] => {
  return reviews.filter(r => r.dachaId === dachaId);
};

export const getDachasByCategory = (category: string): Dacha[] => {
  return dachas.filter(d => d.category === category);
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('uz-UZ').format(price);
};

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('uz-UZ', {
    day: 'numeric',
    month: 'long'
  }).format(date);
};
