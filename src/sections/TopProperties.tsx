import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { PropertyCard } from '@/components/PropertyCard';
import { dachas } from '@/data/mockData';

export function TopProperties() {
  // Get top rated dachas
  const topDachas = dachas.slice(0, 6);

  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="section-padding">
        <div className="container-custom">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-2">
                Top dachalar
              </h2>
              <p className="text-muted-foreground">
                Eng yuqori reytingga ega dachalar
              </p>
            </div>
            <Link 
              to="/search" 
              className="hidden md:flex items-center gap-1 text-mint hover:text-mint-dark transition-colors font-medium"
            >
              Barchasi
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topDachas.map((dacha, index) => (
              <div 
                key={dacha.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <PropertyCard dacha={dacha} />
              </div>
            ))}
          </div>

          {/* Mobile View All Link */}
          <div className="mt-8 text-center md:hidden">
            <Link 
              to="/search" 
              className="inline-flex items-center gap-1 text-mint hover:text-mint-dark transition-colors font-medium"
            >
              Barcha dachalar
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
