import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Clock, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { promotions } from '@/data/mockData';

export function Promotions() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="section-padding">
        <div className="container-custom">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-2">
                Aksiyalar
              </h2>
              <p className="text-muted-foreground">
                Chegirmalar va maxsus takliflar
              </p>
            </div>
            <Link
              to="/promotions"
              className="hidden md:flex items-center gap-1 text-mint hover:text-mint-dark transition-colors font-medium"
            >
              Barcha aksiyalar
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Featured Promotion */}
          <div className="relative rounded-3xl overflow-hidden mb-8 animate-fade-in-up min-h-[480px] lg:min-h-[450px] flex">
            <img
              src={promotions[0].image}
              alt={promotions[0].title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-ocean/95 via-ocean/80 to-ocean/40 md:to-transparent" />

            <div className="relative z-10 w-full p-5 lg:p-10 flex flex-col justify-end md:justify-center">
              <div className="max-w-lg mt-auto md:mt-0">
                <span className="inline-block px-3 py-1 bg-coral text-white text-sm font-medium rounded-full mb-4">
                  Cheklangan vaqt
                </span>
                <h3 className="font-montserrat font-bold text-2xl lg:text-3xl text-white mb-3">
                  {promotions[0].title}
                </h3>
                <p className="text-white/80 mb-6">
                  {promotions[0].description}
                </p>

                {/* Countdown Timer */}
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-5 h-5 text-mint" />
                  <div className="flex gap-2">
                    {[
                      { value: timeLeft.days, label: 'kun' },
                      { value: timeLeft.hours, label: 'soat' },
                      { value: timeLeft.minutes, label: 'daq' },
                      { value: timeLeft.seconds, label: 'sek' }
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="glass-dark px-3 py-2 rounded-lg text-center min-w-[60px]"
                      >
                        <div className="font-montserrat font-bold text-xl text-white">
                          {String(item.value).padStart(2, '0')}
                        </div>
                        <div className="text-white/60 text-xs">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Promo Code */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="glass-dark px-4 py-3 rounded-xl flex items-center justify-between sm:justify-start gap-3">
                    <span className="font-mono font-bold text-lg text-mint tracking-wider">
                      {promotions[0].code}
                    </span>
                    <button
                      onClick={() => handleCopyCode(promotions[0].code)}
                      className="w-8 h-8 rounded-lg bg-card/10 flex items-center justify-center hover:bg-card/20 transition-colors"
                    >
                      {copiedCode === promotions[0].code ? (
                        <Check className="w-4 h-4 text-success" />
                      ) : (
                        <Copy className="w-4 h-4 text-white" />
                      )}
                    </button>
                  </div>
                  <Button className="btn-mint">
                    Foydalanish
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Other Promotions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {promotions.slice(1).map((promo, index) => (
              <div
                key={promo.id}
                className="group relative rounded-2xl overflow-hidden card-hover animate-fade-in-up"
                style={{ animationDelay: `${(index + 1) * 100}ms` }}
              >
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean/95 via-ocean/50 to-transparent" />

                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="font-montserrat font-semibold text-xl text-white mb-2">
                    {promo.title}
                  </h3>
                  <p className="text-white/70 text-sm mb-4">
                    {promo.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="glass-dark px-3 py-2 rounded-lg flex items-center gap-2">
                      <span className="font-mono font-bold text-mint">
                        {promo.code}
                      </span>
                      <button
                        onClick={() => handleCopyCode(promo.code)}
                        className="w-6 h-6 rounded hover:bg-card/20 flex items-center justify-center transition-colors"
                      >
                        {copiedCode === promo.code ? (
                          <Check className="w-3 h-3 text-success" />
                        ) : (
                          <Copy className="w-3 h-3 text-white" />
                        )}
                      </button>
                    </div>
                    <span className="text-white/60 text-sm">
                      {promo.discountPercent}% chegirma
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
