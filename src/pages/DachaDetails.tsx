import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Heart, 
  Share2, 
  MapPin, 
  Star, 
  Check,
  Wifi,
  Waves,
  Flame,
  Wind,
  Tv,
  Calendar,
  Info,
  ShieldCheck,
  MessageCircle
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PropertyCard } from '@/components/PropertyCard';
import { Button } from '@/components/ui/button';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { getDachaById, getReviewsByDachaId, dachas, formatPrice } from '@/data/mockData';

const amenityIcons: Record<string, React.ElementType> = {
  'Wi-Fi': Wifi,
  'Basseyn': Waves,
  'BBQ': Flame,
  'Konditsioner': Wind,
  'TV': Tv,
  'default': Check
};

export function DachaDetails() {
  const { id } = useParams<{ id: string }>();
  const dacha = getDachaById(id || '');
  const reviews = getReviewsByDachaId(id || '');
  const [isLiked, setIsLiked] = useState(false);
  const [_selectedImage, _setSelectedImage] = useState(0);
  const [showAllImages, setShowAllImages] = useState(false);
  const [checkIn, _setCheckIn] = useState<Date>();
  const [checkOut, _setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(2);

  if (!dacha) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-montserrat font-bold text-2xl text-foreground mb-4">
            Dacha topilmadi
          </h1>
          <Link to="/search">
            <Button className="btn-primary">Dachalarni ko'rish</Button>
          </Link>
        </div>
      </div>
    );
  }

  const similarDachas = dachas
    .filter(d => d.category === dacha.category && d.id !== dacha.id)
    .slice(0, 3);

  const nights = checkIn && checkOut 
    ? Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
    : 0;
  const totalPrice = nights * dacha.price;
  const serviceFee = Math.round(totalPrice * 0.1);
  const finalPrice = totalPrice + serviceFee;

  return (
    <div className="min-h-screen bg-background">
      <Navbar isScrolled />
      
      <main className="pt-20">
        {/* Gallery */}
        <section className="section-padding py-6">
          <div className="container-custom">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="font-montserrat font-bold text-2xl lg:text-3xl text-foreground mb-2">
                  {dacha.title}
                </h1>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-warning text-warning" />
                    <span className="font-medium">{dacha.rating}</span>
                    <span className="text-muted-foreground">({dacha.reviewCount} sharh)</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{dacha.location.city}, {dacha.location.region}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
                    isLiked 
                      ? 'bg-coral/10 text-coral' 
                      : 'bg-muted hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span className="text-sm font-medium">Saqlash</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-gray-200 rounded-xl transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span className="text-sm font-medium">Ulashish</span>
                </button>
              </div>
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl overflow-hidden">
              {/* Main Image */}
              <div 
                className="relative h-64 md:h-96 cursor-pointer group"
                onClick={() => setShowAllImages(true)}
              >
                <img
                  src={dacha.images[0]}
                  alt={dacha.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              </div>
              
              {/* Thumbnail Grid */}
              <div className="hidden md:grid grid-cols-2 gap-4">
                {dacha.images.slice(1, 5).map((image, index) => (
                  <div
                    key={index}
                    className="relative h-44 cursor-pointer group overflow-hidden rounded-xl"
                    onClick={() => {
                      _setSelectedImage(index + 1);
                      setShowAllImages(true);
                    }}
                  >
                    <img
                      src={image}
                      alt={`${dacha.title} - ${index + 2}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                    {index === 3 && dacha.images.length > 5 && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-white font-medium">
                          +{dacha.images.length - 5} ta rasm
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="section-padding pb-16">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-8">
                {/* Host Info */}
                <div className="flex items-center justify-between pb-8 border-b border-border">
                  <div>
                    <h2 className="font-montserrat font-semibold text-xl mb-2">
                      {dacha.host.name} tomonidan taqdim etilgan
                    </h2>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{dacha.maxGuests} mehmon</span>
                      <span>{dacha.bedrooms} yotoq xonasi</span>
                      <span>{dacha.bathrooms} hammom</span>
                    </div>
                  </div>
                  <div className="relative">
                    <img
                      src={dacha.host.avatar}
                      alt={dacha.host.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    {dacha.host.isVerified && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="font-montserrat font-semibold text-xl mb-4">
                    Dacha haqida
                  </h3>
                  <p className="text-foreground leading-relaxed">
                    {dacha.description}
                  </p>
                </div>

                {/* Features */}
                <div className="py-8 border-t border-b border-border">
                  <h3 className="font-montserrat font-semibold text-xl mb-4">
                    Xususiyatlar
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {dacha.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-mint/10 rounded-lg flex items-center justify-center">
                          <Check className="w-5 h-5 text-mint" />
                        </div>
                        <span className="text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="font-montserrat font-semibold text-xl mb-4">
                    Qulayliklar
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {dacha.amenities.map((amenity) => {
                      const Icon = amenityIcons[amenity.name] || amenityIcons.default;
                      return (
                        <div key={amenity.id} className="flex items-center gap-3">
                          <Icon className="w-5 h-5 text-mint" />
                          <span className="text-foreground text-sm">{amenity.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Rules */}
                <div className="py-8 border-t border-border">
                  <h3 className="font-montserrat font-semibold text-xl mb-4">
                    Uy qoidalari
                  </h3>
                  <div className="space-y-3">
                    {dacha.rules.map((rule, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <Info className="w-5 h-5 text-muted-foreground" />
                        <span className="text-foreground">{rule}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reviews */}
                <div className="py-8 border-t border-border">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-montserrat font-semibold text-xl">
                      Sharhlar ({dacha.reviewCount})
                    </h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-5 h-5 fill-warning text-warning" />
                      <span className="font-bold text-lg">{dacha.rating}</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {reviews.slice(0, 4).map((review) => (
                      <div key={review.id} className="bg-card rounded-xl p-4 shadow-card">
                        <div className="flex items-center gap-3 mb-3">
                          <img
                            src={review.userAvatar}
                            alt={review.userName}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <div>
                            <p className="font-medium text-sm">{review.userName}</p>
                            <p className="text-muted-foreground text-xs">
                              {new Date(review.date).toLocaleDateString('uz-UZ')}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < review.rating
                                  ? 'fill-warning text-warning'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-foreground line-clamp-3">
                          {review.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div className="py-8 border-t border-border">
                  <h3 className="font-montserrat font-semibold text-xl mb-4">
                    Joylashuv
                  </h3>
                  <div className="bg-muted rounded-2xl h-64 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-muted-foreground">
                        {dacha.location.address}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Xarita tez orada qo'shiladi
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Booking Panel */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-card rounded-2xl p-6 shadow-card">
                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="font-montserrat font-bold text-3xl text-foreground">
                      {formatPrice(dacha.price)}
                    </span>
                    <span className="text-muted-foreground">so'm/kun</span>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="border border-border rounded-xl p-3">
                      <label className="text-xs text-muted-foreground block mb-1">
                        Kelish
                      </label>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-mint" />
                        <span className="text-sm font-medium">
                          {checkIn ? checkIn.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short' }) : 'Tanlash'}
                        </span>
                      </div>
                    </div>
                    <div className="border border-border rounded-xl p-3">
                      <label className="text-xs text-muted-foreground block mb-1">
                        Ketish
                      </label>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-mint" />
                        <span className="text-sm font-medium">
                          {checkOut ? checkOut.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short' }) : 'Tanlash'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Guests */}
                  <div className="border border-border rounded-xl p-3 mb-6">
                    <label className="text-xs text-muted-foreground block mb-1">
                      Mehmonlar
                    </label>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{guests} mehmon</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setGuests(Math.max(1, guests - 1))}
                          className="w-8 h-8 rounded-full bg-muted hover:bg-gray-200 flex items-center justify-center transition-colors"
                          disabled={guests <= 1}
                        >
                          -
                        </button>
                        <button
                          onClick={() => setGuests(Math.min(dacha.maxGuests, guests + 1))}
                          className="w-8 h-8 rounded-full bg-muted hover:bg-gray-200 flex items-center justify-center transition-colors"
                          disabled={guests >= dacha.maxGuests}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  {nights > 0 && (
                    <div className="space-y-3 mb-6 pb-6 border-b border-border">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">
                          {formatPrice(dacha.price)} x {nights} kun
                        </span>
                        <span>{formatPrice(totalPrice)} so'm</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Xizmat haqi</span>
                        <span>{formatPrice(serviceFee)} so'm</span>
                      </div>
                    </div>
                  )}

                  {/* Total */}
                  {nights > 0 && (
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-semibold">Jami</span>
                      <span className="font-montserrat font-bold text-xl text-foreground">
                        {formatPrice(finalPrice)} so'm
                      </span>
                    </div>
                  )}

                  {/* Book Button */}
                  <Link to={`/booking/${dacha.id}`}>
                    <Button className="w-full btn-primary h-12 text-lg mb-4">
                      Bron qilish
                    </Button>
                  </Link>

                  {/* Contact Host */}
                  <button className="w-full flex items-center justify-center gap-2 py-3 border border-border rounded-xl hover:bg-muted transition-colors">
                    <MessageCircle className="w-5 h-5 text-mint" />
                    <span className="font-medium">Egu bilan bog'lanish</span>
                  </button>

                  {/* Trust Badge */}
                  <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <ShieldCheck className="w-4 h-4 text-success" />
                    <span>Xavfsiz bron qilish</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Similar Properties */}
        {similarDachas.length > 0 && (
          <section className="section-padding py-16 bg-card">
            <div className="container-custom">
              <h2 className="font-montserrat font-bold text-2xl text-foreground mb-6">
                O'xshash dachalar
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {similarDachas.map((dacha) => (
                  <PropertyCard key={dacha.id} dacha={dacha} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Image Gallery Dialog */}
      <Dialog open={showAllImages} onOpenChange={setShowAllImages}>
        <DialogContent className="max-w-5xl h-[90vh] p-0">
          <DialogHeader className="p-4">
            <DialogTitle>Barcha rasmlar</DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-auto p-4">
            <div className="grid grid-cols-2 gap-4">
              {dacha.images.map((image, index) => (
                <div
                  key={index}
                  className={`relative rounded-xl overflow-hidden ${
                    index === 0 ? 'col-span-2 aspect-video' : 'aspect-square'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${dacha.title} - ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
