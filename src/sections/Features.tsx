import { 
  ShieldCheck, 
  Zap, 
  Lock, 
  Headphones,
  CheckCircle2
} from 'lucide-react';
import { features } from '@/data/mockData';

const iconMap: Record<string, React.ElementType> = {
  ShieldCheck,
  Zap,
  Lock,
  Headphones
};

export function Features() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-ocean relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-mint rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-coral rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="section-padding relative z-10">
        <div className="container-custom">
          {/* Section Header */}
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-white mb-4">
              Nima uchun biz?
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              DachaBook platformasi sizga eng yaxshi dacha bron qilish tajribasini taqdim etadi
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = iconMap[feature.icon] || CheckCircle2;
              return (
                <div
                  key={feature.id}
                  className="group glass-dark rounded-2xl p-6 lg:p-8 text-center card-hover animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-mint/20 to-coral/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-mint" />
                  </div>

                  {/* Content */}
                  <h3 className="font-montserrat font-semibold text-xl text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 lg:mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 glass-dark rounded-2xl p-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-ocean bg-gradient-to-br from-mint to-coral"
                  />
                ))}
              </div>
              <div className="text-center sm:text-left">
                <p className="text-white font-medium">10,000+ mamnun mijoz</p>
                <p className="text-white/70 text-sm">Bizga ishonishadi</p>
              </div>
              <div className="hidden sm:block w-px h-10 bg-card/20" />
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-warning fill-warning"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-white font-medium ml-2">4.9</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
