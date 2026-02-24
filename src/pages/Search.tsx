import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  SlidersHorizontal, 
  Map as MapIcon, 
  List, 
  X,
  Star,
  Wifi,
  Waves,
  Flame,
  Wind,
  Tv,
  Check
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PropertyCard } from '@/components/PropertyCard';
import { SearchBar } from '@/components/SearchBar';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { dachas, amenities, formatPrice } from '@/data/mockData';
import type { Dacha } from '@/types';

const amenityIcons: Record<string, React.ElementType> = {
  'Wi-Fi': Wifi,
  'Basseyn': Waves,
  'BBQ': Flame,
  'Konditsioner': Wind,
  'TV': Tv,
  'default': Check
};

export function Search() {
  const [searchParams] = useSearchParams();
  const locationQuery = searchParams.get('location') || '';
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [, setShowFilters] = useState(false);
  
  // Filter states
  const [priceRange, setPriceRange] = useState([0, 5000000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  // Filter dachas
  const filteredDachas = useMemo(() => {
    return dachas.filter((dacha: Dacha) => {
      // Location filter
      if (locationQuery && !dacha.location.city.toLowerCase().includes(locationQuery.toLowerCase())) {
        return false;
      }
      
      // Price filter
      if (dacha.price < priceRange[0] || dacha.price > priceRange[1]) {
        return false;
      }
      
      // Rating filter
      if (dacha.rating < minRating) {
        return false;
      }
      
      // Category filter
      if (selectedCategory && dacha.category !== selectedCategory) {
        return false;
      }
      
      // Amenities filter
      if (selectedAmenities.length > 0) {
        const dachaAmenityIds = dacha.amenities.map(a => a.id);
        const hasAllAmenities = selectedAmenities.every(id => dachaAmenityIds.includes(id));
        if (!hasAllAmenities) {
          return false;
        }
      }
      
      return true;
    });
  }, [priceRange, selectedAmenities, minRating, selectedCategory]);

  const toggleAmenity = (amenityId: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenityId)
        ? prev.filter(id => id !== amenityId)
        : [...prev, amenityId]
    );
  };

  const clearFilters = () => {
    setPriceRange([0, 5000000]);
    setSelectedAmenities([]);
    setMinRating(0);
    setSelectedCategory('');
  };

  const hasActiveFilters = priceRange[0] > 0 || priceRange[1] < 5000000 || 
    selectedAmenities.length > 0 || minRating > 0 || selectedCategory;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h4 className="font-montserrat font-semibold mb-4">Narx oralig'i</h4>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          max={5000000}
          step={100000}
          className="mb-4"
        />
        <div className="flex items-center justify-between text-sm">
          <span className="px-3 py-1 bg-muted rounded-lg">
            {formatPrice(priceRange[0])} so'm
          </span>
          <span className="px-3 py-1 bg-muted rounded-lg">
            {formatPrice(priceRange[1])} so'm
          </span>
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="font-montserrat font-semibold mb-4">Reyting</h4>
        <div className="space-y-2">
          {[5, 4, 3].map((rating) => (
            <label
              key={rating}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer transition-colors"
            >
              <Checkbox
                checked={minRating === rating}
                onCheckedChange={() => setMinRating(minRating === rating ? 0 : rating)}
              />
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < rating ? 'fill-warning text-warning' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">va yuqori</span>
            </label>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <h4 className="font-montserrat font-semibold mb-4">Qulayliklar</h4>
        <div className="space-y-2">
          {amenities.slice(0, 8).map((amenity) => {
            const Icon = amenityIcons[amenity.name] || amenityIcons.default;
            return (
              <label
                key={amenity.id}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer transition-colors"
              >
                <Checkbox
                  checked={selectedAmenities.includes(amenity.id)}
                  onCheckedChange={() => toggleAmenity(amenity.id)}
                />
                <Icon className="w-4 h-4 text-mint" />
                <span className="text-sm">{amenity.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Apply Button */}
      <Button 
        className="w-full btn-primary"
        onClick={() => setShowFilters(false)}
      >
        Qo'llash
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar isScrolled />
      
      {/* Search Bar Sticky */}
      <div className="sticky top-16 lg:top-20 z-40 bg-card border-b border-border shadow-sm">
        <div className="section-padding py-4">
          <div className="container-custom">
            <SearchBar variant="default" className="max-w-4xl mx-auto" />
          </div>
        </div>
      </div>

      <main className="flex-1">
        <div className="section-padding py-6">
          <div className="container-custom">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="font-montserrat font-bold text-2xl text-foreground">
                  {filteredDachas.length} ta dacha topildi
                </h1>
                <p className="text-muted-foreground text-sm">
                  Sizning mezonlaringizga mos
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Filter Button - Mobile */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="lg:hidden flex items-center gap-2"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      Filterlar
                      {hasActiveFilters && (
                        <span className="w-2 h-2 bg-mint rounded-full" />
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <SheetHeader>
                      <SheetTitle>Filterlar</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterContent />
                    </div>
                  </SheetContent>
                </Sheet>

                {/* View Toggle */}
                <div className="flex items-center bg-muted rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      viewMode === 'list'
                        ? 'bg-card text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <List className="w-4 h-4" />
                    <span className="hidden sm:inline">Ro'yxat</span>
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      viewMode === 'map'
                        ? 'bg-card text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <MapIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">Xarita</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filters */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="text-sm text-muted-foreground">Faol filterlar:</span>
                {priceRange[0] > 0 || priceRange[1] < 5000000 ? (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-mint/10 text-mint rounded-full text-sm">
                    {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])} so'm
                    <button onClick={() => setPriceRange([0, 5000000])}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ) : null}
                {minRating > 0 && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-mint/10 text-mint rounded-full text-sm">
                    {minRating}+ yulduz
                    <button onClick={() => setMinRating(0)}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedAmenities.map(amenityId => {
                  const amenity = amenities.find(a => a.id === amenityId);
                  return amenity ? (
                    <span 
                      key={amenityId}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-mint/10 text-mint rounded-full text-sm"
                    >
                      {amenity.name}
                      <button onClick={() => toggleAmenity(amenityId)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ) : null;
                })}
                <button
                  onClick={clearFilters}
                  className="text-sm text-coral hover:underline"
                >
                  Tozalash
                </button>
              </div>
            )}

            {/* Content */}
            <div className="flex gap-8">
              {/* Filters Sidebar - Desktop */}
              <aside className="hidden lg:block w-72 flex-shrink-0">
                <div className="sticky top-48 bg-card rounded-2xl p-6 shadow-card">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-montserrat font-semibold text-lg">Filterlar</h3>
                    {hasActiveFilters && (
                      <button
                        onClick={clearFilters}
                        className="text-sm text-coral hover:underline"
                      >
                        Tozalash
                      </button>
                    )}
                  </div>
                  <FilterContent />
                </div>
              </aside>

              {/* Results */}
              <div className="flex-1">
                {viewMode === 'list' ? (
                  <div className="space-y-6">
                    {filteredDachas.map((dacha) => (
                      <PropertyCard 
                        key={dacha.id} 
                        dacha={dacha} 
                        variant="horizontal"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-muted rounded-2xl h-[600px] flex items-center justify-center">
                    <div className="text-center">
                      <MapIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        Xarita ko'rinishi tez orada qo'shiladi
                      </p>
                    </div>
                  </div>
                )}

                {filteredDachas.length === 0 && (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                      <SlidersHorizontal className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h3 className="font-montserrat font-semibold text-xl text-foreground mb-2">
                      Hech narsa topilmadi
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Boshqa mezonlarni sinab ko'ring
                    </p>
                    <Button onClick={clearFilters} className="btn-primary">
                      Filterlarni tozalash
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
