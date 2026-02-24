import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Copy,
  Check,
  Tag,
  Percent,
  Gift,
  Calendar,
  Sparkles
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { promotions } from '@/data/mockData';

export function PromotionsPage() {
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
    <div className="min-h-screen bg-background">
      <Navbar isScrolled />

      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="section-padding py-12">
          <div className="container-custom">
            <div className="relative rounded-3xl overflow-hidden min-h-[480px] lg:min-h-[450px] flex">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200"
                alt="Promotions"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-ocean/95 via-ocean/80 to-ocean/40 lg:to-transparent" />

              <div className="relative z-10 w-full flex items-end p-5 pb-8 md:items-center lg:p-16">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint/20 backdrop-blur-sm rounded-full text-mint text-sm mb-4">
                    <Sparkles className="w-4 h-4" />
                    Maxsus takliflar
                  </div>
                  <h1 className="font-montserrat font-bold text-3xl lg:text-5xl text-white mb-4">
                    Eng yaxshi chegirmalar
                  </h1>
                  <p className="text-white/80 text-lg mb-6">
                    DachaBook'da eng yaxshi takliflardan foydalaning va dam olishni yanada arzonroq qiling
                  </p>

                  {/* Countdown */}
                  <div className="flex items-center gap-3">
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
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Active Promotions */}
        <section className="section-padding py-12">
          <div className="container-custom">
            <h2 className="font-montserrat font-bold text-2xl lg:text-3xl text-foreground mb-8">
              Faol aksiyalar
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {promotions.map((promo) => (
                <div
                  key={promo.id}
                  className="group bg-card rounded-2xl overflow-hidden shadow-card card-hover"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={promo.image}
                      alt={promo.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean/80 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1 px-3 py-1 bg-coral text-white rounded-full text-sm font-medium">
                        <Percent className="w-4 h-4" />
                        {promo.discountPercent}% chegirma
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-montserrat font-semibold text-xl text-foreground mb-2">
                      {promo.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {promo.description}
                    </p>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(promo.validFrom).toLocaleDateString('uz-UZ')} - {new Date(promo.validTo).toLocaleDateString('uz-UZ')}
                      </span>
                    </div>

                    {/* Promo Code */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-muted rounded-xl px-4 py-3 flex items-center justify-between">
                        <span className="font-mono font-bold text-mint tracking-wider">
                          {promo.code}
                        </span>
                        <button
                          onClick={() => handleCopyCode(promo.code)}
                          className="w-8 h-8 rounded-lg hover:bg-card flex items-center justify-center transition-colors"
                        >
                          {copiedCode === promo.code ? (
                            <Check className="w-4 h-4 text-success" />
                          ) : (
                            <Copy className="w-4 h-4 text-foreground" />
                          )}
                        </button>
                      </div>
                      <Link to="/search">
                        <Button className="btn-mint">
                          Foydalanish
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How to Use */}
        <section className="section-padding py-12 bg-card">
          <div className="container-custom">
            <h2 className="font-montserrat font-bold text-2xl lg:text-3xl text-foreground mb-8 text-center">
              Promo koddan qanday foydalanish kerak?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: 1,
                  title: 'Dacha tanlang',
                  description: 'Ozingizga yoqqan dachani toping va tanlang',
                  icon: Tag
                },
                {
                  step: 2,
                  title: 'Sanalarni belgilang',
                  description: 'Kelish va ketish sanalarini kiriting',
                  icon: Calendar
                },
                {
                  step: 3,
                  title: 'Promo kodni kiriting',
                  description: 'Bron qilish jarayonida promo kodni qo\'llang',
                  icon: Gift
                },
                {
                  step: 4,
                  title: 'Chegirmadan foydalaning',
                  description: 'Chegirma avtomatik hisoblanadi',
                  icon: Percent
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-16 h-16 bg-mint/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-8 h-8 text-mint" />
                  </div>
                  <div className="w-8 h-8 bg-ocean text-white rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding py-12">
          <div className="container-custom">
            <div className="bg-gradient-to-r from-ocean to-ocean-light rounded-3xl p-8 lg:p-12 text-center">
              <h2 className="font-montserrat font-bold text-2xl lg:text-3xl text-white mb-4">
                Yangi aksiyalardan xabardor bo'ling
              </h2>
              <p className="text-white/80 mb-6 max-w-lg mx-auto">
                Email manzilingizni qoldiring va eng yaxshi takliflar haqida birinchi bo'lib bilib oling
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Email manzilingiz"
                  className="flex-1 px-4 py-3 rounded-xl bg-card/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:bg-card/20"
                />
                <Button className="btn-mint px-6">
                  Obuna bo'lish
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
