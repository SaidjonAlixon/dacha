import { Link } from 'react-router-dom';
import { ArrowRight, Home, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTA() {
  const benefits = [
    'Bepul ro\'yxatdan o\'ting',
    'Dachangizni qo\'shing',
    'Bronlarni boshqaring',
    'Daromad qiling'
  ];

  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="section-padding">
        <div className="container-custom">
          <div className="relative rounded-3xl overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-ocean via-ocean-light to-mint/30" />

            {/* Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-card rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-coral rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
            </div>

            {/* Content */}
            <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-8 lg:p-16">
              {/* Left Side */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-card/10 backdrop-blur-sm rounded-full text-white text-sm mb-6">
                  <Home className="w-4 h-4" />
                  Ega bo'lish
                </div>

                <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-white mb-4">
                  O'z dachangizni qo'shing va{' '}
                  <span className="text-mint">daromad qiling</span>
                </h2>

                <p className="text-white/80 text-lg mb-8 max-w-lg">
                  Dachangizni bizning platformamizga qo'shing va minglab mijozlarga
                  yetkazing. Biz sizga bronlarni boshqarishda yordam beramiz.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2 text-white/90">
                      <CheckCircle2 className="w-5 h-5 text-mint flex-shrink-0" />
                      <span className="text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/host">
                    <Button className="w-full sm:w-auto btn-mint h-12 px-8">
                      Ega bo'lish
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <Link to="/host/help">
                    <Button
                      variant="outline"
                      className="w-full sm:w-auto h-12 px-8 border-white/30 text-white hover:bg-card/10"
                    >
                      Batafsil ma'lumot
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Side - Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-dark rounded-2xl p-6 text-center">
                  <div className="font-montserrat font-bold text-4xl text-mint mb-2">
                    500+
                  </div>
                  <div className="text-white/70 text-sm">Faol egular</div>
                </div>
                <div className="glass-dark rounded-2xl p-6 text-center">
                  <div className="font-montserrat font-bold text-4xl text-coral mb-2">
                    50M+
                  </div>
                  <div className="text-white/70 text-sm">Yillik daromad</div>
                </div>
                <div className="glass-dark rounded-2xl p-6 text-center">
                  <div className="font-montserrat font-bold text-4xl text-white mb-2">
                    95%
                  </div>
                  <div className="text-white/70 text-sm">Bandlik darajasi</div>
                </div>
                <div className="glass-dark rounded-2xl p-6 text-center">
                  <div className="font-montserrat font-bold text-4xl text-warning mb-2">
                    24/7
                  </div>
                  <div className="text-white/70 text-sm">Qo'llab-quvvatlash</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
