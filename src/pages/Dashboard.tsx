import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  Calendar, 
  Heart, 
  Bell, 
  Settings, 
  LogOut,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { bookings, dachas, formatPrice } from '@/data/mockData';

const menuItems = [
  { id: 'bookings', name: 'Mening bronlarim', icon: Calendar },
  { id: 'favorites', name: 'Sevimlilar', icon: Heart },
  { id: 'profile', name: 'Profil', icon: User },
  { id: 'notifications', name: 'Xabarlar', icon: Bell },
  { id: 'settings', name: 'Sozlamalar', icon: Settings },
];

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('bookings');

  const currentBookings = bookings.filter(b => b.status === 'confirmed');
  const pastBookings = bookings.filter(b => b.status === 'completed');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-success/10 text-success rounded-full text-sm">
            <CheckCircle2 className="w-4 h-4" />
            Tasdiqlangan
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-warning/10 text-warning rounded-full text-sm">
            <Clock className="w-4 h-4" />
            Kutilmoqda
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-coral/10 text-coral rounded-full text-sm">
            <XCircle className="w-4 h-4" />
            Bekor qilingan
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm">
            <CheckCircle2 className="w-4 h-4" />
            Yakunlangan
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar isScrolled />
      
      <main className="pt-24 pb-16">
        <div className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar */}
              <aside className="hidden lg:block">
                <div className="sticky top-24 bg-card rounded-2xl p-4 shadow-card">
                  {/* User Info */}
                  <div className="flex items-center gap-4 p-4 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-mint to-coral rounded-full flex items-center justify-center">
                      <User className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Azizbek Rahimov</p>
                      <p className="text-sm text-muted-foreground">azizbek@example.com</p>
                    </div>
                  </div>

                  {/* Menu */}
                  <nav className="space-y-1">
                    {menuItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                          activeTab === item.id
                            ? 'bg-mint/10 text-mint'
                            : 'hover:bg-muted text-foreground'
                        }`}
                      >
                        <item.icon className="w-5 h-5" />
                        <span className="font-medium">{item.name}</span>
                      </button>
                    ))}
                    <Separator className="my-2" />
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-coral hover:bg-coral/10 transition-colors">
                      <LogOut className="w-5 h-5" />
                      <span className="font-medium">Chiqish</span>
                    </button>
                  </nav>
                </div>
              </aside>

              {/* Mobile Menu */}
              <div className="lg:hidden">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="w-full grid grid-cols-5">
                    {menuItems.slice(0, 5).map((item) => (
                      <TabsTrigger key={item.id} value={item.id} className="flex flex-col items-center gap-1 py-2">
                        <item.icon className="w-5 h-5" />
                        <span className="text-xs hidden sm:inline">{item.name}</span>
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                {/* Bookings Tab */}
                {activeTab === 'bookings' && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h1 className="font-montserrat font-bold text-2xl">Mening bronlarim</h1>
                    </div>

                    <Tabs defaultValue="current">
                      <TabsList className="mb-6">
                        <TabsTrigger value="current">
                          Joriy ({currentBookings.length})
                        </TabsTrigger>
                        <TabsTrigger value="past">
                          O'tgan ({pastBookings.length})
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="current" className="space-y-4">
                        {currentBookings.map((booking) => (
                          <div
                            key={booking.id}
                            className="bg-card rounded-2xl p-4 shadow-card"
                          >
                            <div className="flex flex-col sm:flex-row gap-4">
                              <img
                                src={booking.dachaImage}
                                alt={booking.dachaTitle}
                                className="w-full sm:w-32 h-32 rounded-xl object-cover"
                              />
                              <div className="flex-1">
                                <div className="flex items-start justify-between gap-4 mb-2">
                                  <div>
                                    <h3 className="font-semibold text-lg">{booking.dachaTitle}</h3>
                                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                                      <MapPin className="w-4 h-4" />
                                      <span>Toshkent viloyati</span>
                                    </div>
                                  </div>
                                  {getStatusBadge(booking.status)}
                                </div>

                                <div className="flex items-center gap-4 text-sm mb-4">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4 text-mint" />
                                    <span>
                                      {new Date(booking.checkIn).toLocaleDateString('uz-UZ', { 
                                        day: 'numeric', 
                                        month: 'short' 
                                      })} - {new Date(booking.checkOut).toLocaleDateString('uz-UZ', { 
                                        day: 'numeric', 
                                        month: 'short' 
                                      })}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <User className="w-4 h-4 text-mint" />
                                    <span>{booking.guests} mehmon</span>
                                  </div>
                                </div>

                                {booking.daysUntilCheckIn && (
                                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-mint/10 text-mint rounded-lg text-sm mb-4">
                                    <Clock className="w-4 h-4" />
                                    {booking.daysUntilCheckIn} kun qoldi
                                  </div>
                                )}

                                <div className="flex items-center justify-between pt-4 border-t border-border">
                                  <div>
                                    <span className="font-montserrat font-bold text-lg text-foreground">
                                      {formatPrice(booking.finalPrice)}
                                    </span>
                                    <span className="text-muted-foreground text-sm"> so'm</span>
                                  </div>
                                  <div className="flex gap-2">
                                    <Link to={`/booking/${booking.id}`}>
                                      <Button variant="outline" size="sm">
                                        Batafsil
                                      </Button>
                                    </Link>
                                    <Button variant="outline" size="sm" className="text-coral hover:bg-coral/10">
                                      Bekor qilish
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}

                        {currentBookings.length === 0 && (
                          <div className="text-center py-16 bg-card rounded-2xl">
                            <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                            <h3 className="font-montserrat font-semibold text-xl mb-2">
                              Joriy bronlar yo'q
                            </h3>
                            <p className="text-muted-foreground mb-6">
                              Hozircha sizda faol bronlar mavjud emas
                            </p>
                            <Link to="/search">
                              <Button className="btn-primary">Dacha qidirish</Button>
                            </Link>
                          </div>
                        )}
                      </TabsContent>

                      <TabsContent value="past" className="space-y-4">
                        {pastBookings.map((booking) => (
                          <div
                            key={booking.id}
                            className="bg-card rounded-2xl p-4 shadow-card opacity-70"
                          >
                            <div className="flex flex-col sm:flex-row gap-4">
                              <img
                                src={booking.dachaImage}
                                alt={booking.dachaTitle}
                                className="w-full sm:w-32 h-32 rounded-xl object-cover"
                              />
                              <div className="flex-1">
                                <div className="flex items-start justify-between gap-4 mb-2">
                                  <div>
                                    <h3 className="font-semibold text-lg">{booking.dachaTitle}</h3>
                                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                                      <MapPin className="w-4 h-4" />
                                      <span>Toshkent viloyati</span>
                                    </div>
                                  </div>
                                  {getStatusBadge(booking.status)}
                                </div>

                                <div className="flex items-center gap-4 text-sm mb-4">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4 text-mint" />
                                    <span>
                                      {new Date(booking.checkIn).toLocaleDateString('uz-UZ', { 
                                        day: 'numeric', 
                                        month: 'short' 
                                      })} - {new Date(booking.checkOut).toLocaleDateString('uz-UZ', { 
                                        day: 'numeric', 
                                        month: 'short' 
                                      })}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-border">
                                  <div>
                                    <span className="font-montserrat font-bold text-lg text-foreground">
                                      {formatPrice(booking.finalPrice)}
                                    </span>
                                    <span className="text-muted-foreground text-sm"> so'm</span>
                                  </div>
                                  <Button variant="outline" size="sm">
                                    Sharh qoldirish
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </TabsContent>
                    </Tabs>
                  </div>
                )}

                {/* Favorites Tab */}
                {activeTab === 'favorites' && (
                  <div className="space-y-6">
                    <h1 className="font-montserrat font-bold text-2xl">Sevimlilar</h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {dachas.slice(0, 4).map((dacha) => (
                        <div key={dacha.id} className="bg-card rounded-2xl overflow-hidden shadow-card">
                          <div className="relative h-48">
                            <img
                              src={dacha.images[0]}
                              alt={dacha.title}
                              className="w-full h-full object-cover"
                            />
                            <button className="absolute top-3 right-3 w-10 h-10 bg-coral rounded-full flex items-center justify-center">
                              <Heart className="w-5 h-5 text-white fill-current" />
                            </button>
                          </div>
                          <div className="p-4">
                            <h3 className="font-semibold mb-2">{dacha.title}</h3>
                            <div className="flex items-center justify-between">
                              <span className="font-montserrat font-bold text-foreground">
                                {formatPrice(dacha.price)} so'm
                              </span>
                              <Link to={`/dacha/${dacha.id}`}>
                                <Button size="sm" className="btn-primary">
                                  Ko'rish
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <div className="space-y-6">
                    <h1 className="font-montserrat font-bold text-2xl">Profil</h1>
                    <div className="bg-card rounded-2xl p-6 shadow-card">
                      <div className="flex items-center gap-6 mb-8">
                        <div className="w-24 h-24 bg-gradient-to-br from-mint to-coral rounded-full flex items-center justify-center">
                          <User className="w-12 h-12 text-white" />
                        </div>
                        <div>
                          <h2 className="font-montserrat font-bold text-xl">Azizbek Rahimov</h2>
                          <p className="text-muted-foreground">Foydalanuvchi</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label>Ism</Label>
                          <Input defaultValue="Azizbek" className="mt-1.5" />
                        </div>
                        <div>
                          <Label>Familiya</Label>
                          <Input defaultValue="Rahimov" className="mt-1.5" />
                        </div>
                        <div>
                          <Label>Email</Label>
                          <Input defaultValue="azizbek@example.com" className="mt-1.5" />
                        </div>
                        <div>
                          <Label>Telefon</Label>
                          <Input defaultValue="+998 90 123 45 67" className="mt-1.5" />
                        </div>
                      </div>

                      <Button className="mt-6 btn-primary">Saqlash</Button>
                    </div>
                  </div>
                )}

                {/* Other tabs placeholder */}
                {['notifications', 'settings'].includes(activeTab) && (
                  <div className="text-center py-16 bg-card rounded-2xl">
                    <Settings className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-montserrat font-semibold text-xl mb-2">
                      Tez orada
                    </h3>
                    <p className="text-muted-foreground">
                      Bu bo'lim tez orada qo'shiladi
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
