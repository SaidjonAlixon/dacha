import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Star, 
  MapPin, 
  Users, 
  Bed, 
  Bath,
  Wifi,
  Waves,
  Flame,
  Wind,
  Tv,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Dacha } from '@/types';
import { formatPrice } from '@/data/mockData';

interface PropertyCardProps {
  dacha: Dacha;
  variant?: 'default' | 'horizontal' | 'compact';
  showActions?: boolean;
}

const amenityIcons: Record<string, React.ElementType> = {
  'Wi-Fi': Wifi,
  'Basseyn': Waves,
  'BBQ': Flame,
  'Konditsioner': Wind,
  'TV': Tv,
  'Kir yuvish': Check,
  'default': Check
};

export function PropertyCard({ 
  dacha, 
  variant = 'default',
  showActions = true 
}: PropertyCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const visibleAmenities = dacha.amenities.slice(0, 4);

  if (variant === 'horizontal') {
    return (
      <Link to={`/dacha/${dacha.id}`}>
        <div className="group flex flex-col sm:flex-row gap-4 bg-card rounded-2xl overflow-hidden shadow-card card-hover">
          {/* Image */}
          <div className="relative w-full sm:w-64 h-48 sm:h-auto flex-shrink-0 overflow-hidden">
            {!imageLoaded && (
              <div className="absolute inset-0 skeleton" />
            )}
            <img
              src={dacha.images[0]}
              alt={dacha.title}
              className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
            />
            {showActions && (
              <button
                onClick={handleLike}
                className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  isLiked 
                    ? 'bg-coral text-white' 
                    : 'bg-card/90 text-foreground hover:bg-card'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
            )}
            <div className="absolute bottom-3 left-3 px-2 py-1 bg-card/90 rounded-lg text-xs font-medium">
              {dacha.category === 'mountain' && "Tog'"}
              {dacha.category === 'lake' && "Ko'l"}
              {dacha.category === 'eco' && 'Eco'}
              {dacha.category === 'luxury' && 'Luxury'}
              {dacha.category === 'forest' && "O'rmon"}
              {dacha.category === 'riverside' && "Daryo"}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-4 sm:py-4 sm:pr-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-montserrat font-semibold text-lg line-clamp-1 group-hover:text-mint transition-colors">
                {dacha.title}
              </h3>
              <div className="flex items-center gap-1 flex-shrink-0">
                <Star className="w-4 h-4 fill-warning text-warning" />
                <span className="font-medium text-sm">{dacha.rating}</span>
                <span className="text-muted-foreground text-sm">({dacha.reviewCount})</span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
              <MapPin className="w-4 h-4" />
              <span>{dacha.location.city}, {dacha.location.distance}</span>
            </div>

            <div className="flex items-center gap-4 text-sm text-foreground mb-3">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4 text-mint" />
                <span>{dacha.maxGuests} mehmon</span>
              </div>
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4 text-mint" />
                <span>{dacha.bedrooms} xona</span>
              </div>
              <div className="flex items-center gap-1">
                <Bath className="w-4 h-4 text-mint" />
                <span>{dacha.bathrooms} hammom</span>
              </div>
            </div>

            {/* Amenities */}
            <div className="flex flex-wrap gap-2 mb-4">
              {visibleAmenities.map((amenity) => {
                const Icon = amenityIcons[amenity.name] || amenityIcons.default;
                return (
                  <span
                    key={amenity.id}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded-lg text-xs text-muted-foreground"
                  >
                    <Icon className="w-3 h-3" />
                    {amenity.name}
                  </span>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div>
                <span className="font-montserrat font-bold text-xl text-foreground">
                  {formatPrice(dacha.price)}
                </span>
                <span className="text-muted-foreground text-sm"> so'm/kun</span>
              </div>
              <Button className="btn-primary">Bron qilish</Button>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'compact') {
    return (
      <Link to={`/dacha/${dacha.id}`}>
        <div className="group bg-card rounded-xl overflow-hidden shadow-card card-hover">
          <div className="relative h-40 overflow-hidden">
            {!imageLoaded && <div className="absolute inset-0 skeleton" />}
            <img
              src={dacha.images[0]}
              alt={dacha.title}
              className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
            />
            {showActions && (
              <button
                onClick={handleLike}
                className={`absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  isLiked 
                    ? 'bg-coral text-white' 
                    : 'bg-card/90 text-foreground hover:bg-card'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>
          <div className="p-3">
            <div className="flex items-center gap-1 mb-1">
              <Star className="w-3 h-3 fill-warning text-warning" />
              <span className="text-xs font-medium">{dacha.rating}</span>
              <span className="text-muted-foreground text-xs">({dacha.reviewCount})</span>
            </div>
            <h3 className="font-medium text-sm line-clamp-1 mb-1">{dacha.title}</h3>
            <p className="text-muted-foreground text-xs mb-2">{dacha.location.city}</p>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sm text-foreground">{formatPrice(dacha.price)}</span>
              <span className="text-muted-foreground text-xs">so'm</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <Link to={`/dacha/${dacha.id}`}>
      <div className="group bg-card rounded-2xl overflow-hidden shadow-card card-hover">
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          {!imageLoaded && <div className="absolute inset-0 skeleton" />}
          <img
            src={dacha.images[0]}
            alt={dacha.title}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {showActions && (
            <button
              onClick={handleLike}
              className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                isLiked 
                  ? 'bg-coral text-white animate-pulse-heart' 
                  : 'bg-card/90 text-foreground hover:bg-card'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            </button>
          )}
          <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-card/90 rounded-lg text-xs font-medium">
            {dacha.category === 'mountain' && "Tog' dachasi"}
            {dacha.category === 'lake' && "Ko'l bo'yi"}
            {dacha.category === 'eco' && 'Eco dacha'}
            {dacha.category === 'luxury' && 'Luxury villa'}
            {dacha.category === 'forest' && "O'rmon uyi"}
            {dacha.category === 'riverside' && "Daryo bo'yi"}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-montserrat font-semibold text-lg line-clamp-1 group-hover:text-mint transition-colors">
              {dacha.title}
            </h3>
            <div className="flex items-center gap-1 flex-shrink-0">
              <Star className="w-4 h-4 fill-warning text-warning" />
              <span className="font-medium text-sm">{dacha.rating}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
            <MapPin className="w-4 h-4" />
            <span>{dacha.location.city}, {dacha.location.distance}</span>
          </div>

          {/* Amenities */}
          <div className="flex flex-wrap gap-2 mb-4">
            {visibleAmenities.map((amenity) => {
              const Icon = amenityIcons[amenity.name] || amenityIcons.default;
              return (
                <span
                  key={amenity.id}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-muted rounded-lg text-xs text-muted-foreground"
                >
                  <Icon className="w-3.5 h-3.5" />
                  {amenity.name}
                </span>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div>
              <span className="font-montserrat font-bold text-xl text-foreground">
                {formatPrice(dacha.price)}
              </span>
              <span className="text-muted-foreground text-sm"> so'm/kun</span>
            </div>
            <Button className="btn-primary">Bron qilish</Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
