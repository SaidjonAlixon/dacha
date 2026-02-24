import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Calendar, 
  TrendingUp, 
  MessageSquare, 
  Users,
  DollarSign,
  Star,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { dachas, formatPrice } from '@/data/mockData';

export function HostDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { 
      title: 'Jami daromad', 
      value: '45,200,000', 
      change: '+12%', 
      trend: 'up',
      icon: DollarSign 
    },
    { 
      title: 'Faol bronlar', 
      value: '8', 
      change: '+3', 
      trend: 'up',
      icon: Calendar 
    },
    { 
      title: 'Mijozlar', 
      value: '156', 
      change: '+28', 
      trend: 'up',
      icon: Users 
    },
    { 
      title: 'O\'rtacha reyting', 
      value: '4.8', 
      change: '+0.2', 
      trend: 'up',
      icon: Star 
    },
  ];

  const recentBookings = [
    { id: 1, guest: 'Sardor Aliev', dacha: "Tog' dachasi 'Alpine'", dates: '15-20 fev', amount: 6000000, status: 'confirmed' },
    { id: 2, guest: 'Malika Karimova', dacha: "Ko'l bo'yi 'Serenity'", dates: '22-25 fev', amount: 5400000, status: 'pending' },
    { id: 3, guest: 'Dilshod Tursunov', dacha: "Eco dacha 'Green Valley'", dates: '1-3 mart', amount: 2400000, status: 'confirmed' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar isScrolled />
      
      <main className="pt-24 pb-16">
        <div className="section-padding">
          <div className="container-custom">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h1 className="font-montserrat font-bold text-2xl lg:text-3xl text-foreground">
                  Egu kabineti
                </h1>
                <p className="text-muted-foreground">
                  Dachalaringizni boshqaring va daromad oling
                </p>
              </div>
              <Link to="/host/add">
                <Button className="btn-primary">
                  <Plus className="w-5 h-5 mr-2" />
                  Dacha qo'shish
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-card rounded-2xl p-5 shadow-card">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-mint/10 rounded-xl flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-mint" />
                    </div>
                    <span className={`flex items-center gap-1 text-sm ${
                      stat.trend === 'up' ? 'text-success' : 'text-coral'
                    }`}>
                      {stat.trend === 'up' ? (
                        <ArrowUpRight className="w-4 h-4" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4" />
                      )}
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm">{stat.title}</p>
                  <p className="font-montserrat font-bold text-2xl text-foreground">
                    {stat.title === 'Jami daromad' ? formatPrice(parseInt(stat.value)) : stat.value}
                    {stat.title === 'Jami daromad' && <span className="text-sm font-normal text-muted-foreground"> so'm</span>}
                  </p>
                </div>
              ))}
            </div>

            {/* Main Content */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="overview">Umumiy</TabsTrigger>
                <TabsTrigger value="bookings">Bronlar</TabsTrigger>
                <TabsTrigger value="properties">Dachalar</TabsTrigger>
                <TabsTrigger value="messages">Xabarlar</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Recent Bookings */}
                  <div className="lg:col-span-2 bg-card rounded-2xl p-6 shadow-card">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-montserrat font-semibold text-lg">So'ngi bronlar</h2>
                      <Button variant="ghost" size="sm">
                        Barchasi
                      </Button>
                    </div>
                    <div className="space-y-4">
                      {recentBookings.map((booking) => (
                        <div key={booking.id} className="flex items-center justify-between p-4 bg-muted rounded-xl">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-ocean rounded-full flex items-center justify-center text-white font-medium">
                              {booking.guest.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium">{booking.guest}</p>
                              <p className="text-sm text-muted-foreground">{booking.dacha}</p>
                              <p className="text-xs text-muted-foreground">{booking.dates}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-foreground">{formatPrice(booking.amount)} so'm</p>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              booking.status === 'confirmed' 
                                ? 'bg-success/10 text-success' 
                                : 'bg-warning/10 text-warning'
                            }`}>
                              {booking.status === 'confirmed' ? 'Tasdiqlangan' : 'Kutilmoqda'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-card rounded-2xl p-6 shadow-card">
                    <h2 className="font-montserrat font-semibold text-lg mb-6">Tezkor harakatlar</h2>
                    <div className="space-y-3">
                      <Link to="/host/add">
                        <Button variant="outline" className="w-full justify-start gap-3">
                          <Plus className="w-5 h-5 text-mint" />
                          Yangi dacha qo'shish
                        </Button>
                      </Link>
                      <Button variant="outline" className="w-full justify-start gap-3">
                        <Calendar className="w-5 h-5 text-mint" />
                        Kalendar ko'rinishi
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-3">
                        <TrendingUp className="w-5 h-5 text-mint" />
                        Hisobotlar
                      </Button>
                      <Button variant="outline" className="w-full justify-start gap-3">
                        <MessageSquare className="w-5 h-5 text-mint" />
                        Xabarlar
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Properties Preview */}
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="font-montserrat font-semibold text-lg">Mening dachalarim</h2>
                    <Button variant="ghost" size="sm">
                      Barchasi
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {dachas.slice(0, 3).map((dacha) => (
                      <div key={dacha.id} className="flex gap-4 p-4 bg-muted rounded-xl">
                        <img
                          src={dacha.images[0]}
                          alt={dacha.title}
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{dacha.title}</p>
                          <div className="flex items-center gap-1 mt-1">
                            <Star className="w-4 h-4 fill-warning text-warning" />
                            <span className="text-sm">{dacha.rating}</span>
                            <span className="text-muted-foreground text-sm">({dacha.reviewCount})</span>
                          </div>
                          <p className="text-foreground font-semibold mt-2">
                            {formatPrice(dacha.price)} so'm
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="bookings">
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <p className="text-muted-foreground text-center py-12">
                    Batafsil bronlar ro'yxati tez orada qo'shiladi
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="properties">
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <p className="text-muted-foreground text-center py-12">
                    Dachalarni boshqarish tez orada qo'shiladi
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="messages">
                <div className="bg-card rounded-2xl p-6 shadow-card">
                  <p className="text-muted-foreground text-center py-12">
                    Xabarlar tez orada qo'shiladi
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
