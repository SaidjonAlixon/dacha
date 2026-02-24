import { Link } from 'react-router-dom';
import { 
  Mountain, 
  Waves, 
  Leaf, 
  Crown, 
  Trees, 
  Fish,
  ChevronRight
} from 'lucide-react';
import { categories } from '@/data/mockData';

const iconMap: Record<string, React.ElementType> = {
  Mountain,
  Waves,
  Leaf,
  Crown,
  Trees,
  Fish
};

export function Categories() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="section-padding">
        <div className="container-custom">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-2">
                Kategoriyalar
              </h2>
              <p className="text-muted-foreground">
                O'zingizga mos dacha turini tanlang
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

          {/* Categories Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => {
              const Icon = iconMap[category.icon] || Mountain;
              return (
                <Link
                  key={category.id}
                  to={`/search?category=${category.id}`}
                  className="group relative overflow-hidden rounded-2xl aspect-[4/5] card-hover"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Background Image */}
                  <img
                    src={category.image}
                    alt={category.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ocean/90 via-ocean/30 to-transparent" />
                  
                  {/* Content */}
                  <div className="absolute inset-0 p-4 flex flex-col justify-end">
                    <div className="w-10 h-10 rounded-xl bg-card/20 backdrop-blur-sm flex items-center justify-center mb-3 group-hover:bg-mint transition-colors">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-montserrat font-semibold text-white mb-1">
                      {category.name}
                    </h3>
                    <p className="text-white/70 text-sm">
                      {category.count} ta dacha
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Mobile View All Link */}
          <div className="mt-6 text-center md:hidden">
            <Link 
              to="/search" 
              className="inline-flex items-center gap-1 text-mint hover:text-mint-dark transition-colors font-medium"
            >
              Barcha kategoriyalar
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
