import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquare, ThumbsUp, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { reviews, dachas } from '@/data/mockData';

export function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const visibleReviews = reviews.slice(0, 5);
  const currentReview = visibleReviews[currentIndex];
  const currentDacha = dachas.find(d => d.id === currentReview?.dachaId);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? visibleReviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === visibleReviews.length - 1 ? 0 : prev + 1));
  };

  if (!currentReview) return null;

  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="section-padding">
        <div className="container-custom">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Mijozlar fikrlari
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Bizning mijozlarimizning haqiqiy fikrlari va tajribalari
            </p>
          </div>

          {/* Main Review Card */}
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-card dark:bg-slate-900/50 border border-border rounded-3xl p-8 lg:p-12 shadow-card dark:shadow-none">
              {/* Quote Icon */}
              <div className="absolute -top-6 left-8 w-12 h-12 bg-mint rounded-2xl flex items-center justify-center shadow-lg">
                <Quote className="w-6 h-6 text-white" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                {/* User Info */}
                <div className="text-center lg:text-left">
                  <div className="relative inline-block mb-4">
                    <img
                      src={currentReview.userAvatar}
                      alt={currentReview.userName}
                      className="w-20 h-20 rounded-2xl object-cover"
                    />
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <h4 className="font-montserrat font-semibold text-lg text-foreground">
                    {currentReview.userName}
                  </h4>
                  <div className="flex items-center justify-center lg:justify-start gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < currentReview.rating
                          ? 'fill-warning text-warning'
                          : 'text-gray-300 dark:text-gray-600'
                          }`}
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm mt-2">
                    {new Date(currentReview.date).toLocaleDateString('uz-UZ', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>

                {/* Review Content */}
                <div className="lg:col-span-2">
                  <p className="text-lg lg:text-xl text-foreground leading-relaxed mb-6">
                    "{currentReview.comment}"
                  </p>

                  {currentDacha && (
                    <div className="flex items-center gap-4 p-4 bg-muted/50 dark:bg-slate-800/50 rounded-xl border border-border">
                      <img
                        src={currentDacha.images[0]}
                        alt={currentDacha.title}
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground">Dacha</p>
                        <Link
                          to={`/dacha/${currentDacha.id}`}
                          className="font-medium text-foreground hover:text-mint transition-colors"
                        >
                          {currentDacha.title}
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
                <div className="flex items-center gap-2">
                  {visibleReviews.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentIndex
                        ? 'w-8 bg-mint'
                        : 'bg-gray-300 hover:bg-gray-400'
                        }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handlePrev}
                    className="rounded-full w-10 h-10"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleNext}
                    className="rounded-full w-10 h-10"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Review Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {[
              {
                value: '4.9',
                label: 'O\'rtacha reyting',
                icon: Star,
                color: 'text-orange-400',
                bgGlow: 'group-hover:bg-orange-400/10',
                borderGlow: 'group-hover:border-orange-400/30'
              },
              {
                value: '2,500+',
                label: 'Sharhlar',
                icon: MessageSquare,
                color: 'text-mint',
                bgGlow: 'group-hover:bg-mint/10',
                borderGlow: 'group-hover:border-mint/30'
              },
              {
                value: '98%',
                label: 'Tavsiya etadi',
                icon: ThumbsUp,
                color: 'text-blue-400',
                bgGlow: 'group-hover:bg-blue-400/10',
                borderGlow: 'group-hover:border-blue-400/30'
              },
              {
                value: '10k+',
                label: 'Mijozlar',
                icon: Users,
                color: 'text-purple-400',
                bgGlow: 'group-hover:bg-purple-400/10',
                borderGlow: 'group-hover:border-purple-400/30'
              }
            ].map((stat, index) => (
              <div
                key={index}
                className={`group text-center p-6 bg-card dark:bg-slate-900/50 rounded-2xl border border-transparent transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg ${stat.bgGlow} ${stat.borderGlow} cursor-default`}
              >
                <div className={`mx-auto w-12 h-12 flex items-center justify-center rounded-xl bg-background dark:bg-slate-800 mb-4 transition-colors duration-300 group-hover:bg-transparent`}>
                  <stat.icon className={`w-6 h-6 ${stat.color} transition-colors duration-300`} />
                </div>
                <div className={`font-montserrat font-bold text-3xl mb-1 transition-colors duration-300 ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm font-medium group-hover:text-foreground transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
