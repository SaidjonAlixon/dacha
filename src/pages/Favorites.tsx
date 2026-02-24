import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, MapPin, Star } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { dachas, formatPrice } from '@/data/mockData';

export function Favorites() {
  const [favorites, setFavorites] = useState(dachas.slice(0, 4));

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter(f => f.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar isScrolled />
      
      <main className="pt-24 pb-16">
        <div className="section-padding">
          <div className="container-custom">
            {/* Header */}
            <div className="mb-8">
              <h1 className="font-montserrat font-bold text-2xl lg:text-3xl text-foreground mb-2">
                Sevimlilar
              </h1>
              <p className="text-muted-foreground">
                Siz saqlagan {favorites.length} ta dacha
              </p>
            </div>

            {favorites.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((dacha) => (
                  <div 
                    key={dacha.id} 
                    className="group bg-card rounded-2xl overflow-hidden shadow-card card-hover"
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={dacha.images[0]}
                        alt={dacha.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <button
                        onClick={() => removeFavorite(dacha.id)}
                        className="absolute top-3 right-3 w-10 h-10 bg-coral rounded-full flex items-center justify-center hover:bg-coral-dark transition-colors"
                      >
                        <Trash2 className="w-5 h-5 text-white" />
                      </button>
                      <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-card/90 backdrop-blur-sm rounded-lg text-xs font-medium">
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

                      <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
                        <MapPin className="w-4 h-4" />
                        <span>{dacha.location.city}, {dacha.location.distance}</span>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div>
                          <span className="font-montserrat font-bold text-xl text-foreground">
                            {formatPrice(dacha.price)}
                          </span>
                          <span className="text-muted-foreground text-sm"> so'm/kun</span>
                        </div>
                        <Link to={`/dacha/${dacha.id}`}>
                          <Button className="btn-primary">Bron qilish</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-card rounded-2xl">
                <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="font-montserrat font-semibold text-xl mb-2">
                  Sevimlilar bo'sh
                </h2>
                <p className="text-muted-foreground mb-6">
                  Siz hali hech qanday dachani sevimlilarga qo'shmagansiz
                </p>
                <Link to="/search">
                  <Button className="btn-primary">Dachalarni ko'rish</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
