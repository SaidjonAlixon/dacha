import { Calendar, ArrowRight, Newspaper, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';

const NEWS_ITEMS = [
  {
    id: '1',
    title: "Yangi mavsumda dacha bron qilish — 2026 yil maslahatlari",
    excerpt: "Bahor va yoz mavsumi uchun eng mashhur dachalarni bron qilish vaqtida. Qayerda va qachon bron qilish ma'qul ekanini bilib oling.",
    date: "2026-02-20",
    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600",
    category: "Maslahat",
  },
  {
    id: '2',
    title: "DachaBook'da yangi viloyatlar: Samarqand va Buxoro",
    excerpt: "O'zbekistonning tarixiy shaharlari atrofidagi dachalar endi platformamizda. Samarqand va Buxoro yaqinidagi dam olish joylari.",
    date: "2026-02-18",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600",
    category: "Platforma",
  },
  {
    id: '3',
    title: "Oilaviy dam olish uchun eng yaxshi 5 ta dacha",
    excerpt: "Bolalar bilan qulay, xavfsiz va qiziqarli dam olish uchun tavsiya etiladigan dachalar ro'yxati.",
    date: "2026-02-15",
    image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=600",
    category: "Tanlov",
  },
  {
    id: '4',
    title: "Bahor aksiyasi: bir hafta uchun 20% chegirma",
    excerpt: "Mart va aprel oylarida 7 kunlik bron qilganlar uchun maxsus chegirma. Promo kod: BAHOR2026",
    date: "2026-02-12",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=600",
    category: "Aksiya",
  },
  {
    id: '5',
    title: "Dacha xo'jaligida qishki tayyorgarlik qanday bo'ladi",
    excerpt: "Qish mavsumi uchun dachani to'g'ri yopish va keyingi yilga tayyorgarlik ko'rish bo'yicha qisqa qo'llanma.",
    date: "2026-02-08",
    image: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?w=600",
    category: "Maslahat",
  },
  {
    id: '6',
    title: "Mamnun mijozlar soni 10 000 dan oshdi",
    excerpt: "DachaBook jamoasi sizning ishonchingiz uchun minnatdor. Yangi statistika va mijozlar fikrlari.",
    date: "2026-02-05",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=600",
    category: "Platforma",
  },
];

export function News() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar isScrolled />

      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="section-padding py-12">
          <div className="container-custom">
            <div className="relative rounded-3xl overflow-hidden min-h-[320px] lg:min-h-[380px] flex">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200"
                alt="Yangiliklar"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-ocean/95 via-ocean/80 to-ocean/50 lg:to-transparent" />

              <div className="relative z-10 w-full flex items-end p-6 pb-8 md:items-center lg:p-14">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint/20 backdrop-blur-sm rounded-full text-mint text-sm mb-4">
                    <Newspaper className="w-4 h-4" />
                    Yangiliklar va maqolalar
                  </div>
                  <h1 className="font-montserrat font-bold text-3xl lg:text-5xl text-white mb-4">
                    Yangiliklar
                  </h1>
                  <p className="text-white/85 text-lg">
                    DachaBook platformasi, aksiyalar va dam olish bo'yicha foydali ma'lumotlar
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* News grid */}
        <section className="section-padding py-12">
          <div className="container-custom">
            <div className="flex items-center gap-2 mb-8">
              <Sparkles className="w-5 h-5 text-mint" />
              <h2 className="font-montserrat font-bold text-2xl lg:text-3xl text-foreground">
                So'nggi yangiliklar
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {NEWS_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="group bg-card rounded-2xl overflow-hidden shadow-card card-hover border border-white/5"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ocean/90 via-ocean/30 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-mint/90 text-slate-900 rounded-full text-xs font-semibold">
                        {item.category}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-white/90 text-sm">
                      <Calendar className="w-4 h-4 shrink-0" />
                      <span>{new Date(item.date).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-montserrat font-semibold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-mint transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {item.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-mint font-medium text-sm hover:gap-3 transition-all cursor-default">
                      Batafsil
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding py-12">
          <div className="container-custom">
            <div className="bg-gradient-to-r from-ocean to-ocean-light rounded-3xl p-8 lg:p-12 text-center">
              <h2 className="font-montserrat font-bold text-2xl lg:text-3xl text-white mb-4">
                Yangiliklardan xabardor bo'ling
              </h2>
              <p className="text-white/80 mb-6 max-w-lg mx-auto">
                Email orqali yangi maqolalar va aksiyalar haqida birinchi bo'lib bilib oling
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Email manzilingiz"
                  className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20"
                />
                <Button className="bg-mint text-slate-900 hover:bg-mint/90 px-6 font-semibold">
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
