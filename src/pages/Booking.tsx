import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  Check, 
  ShieldCheck, 
  CreditCard,
  Smartphone,
  Building2,
  User,
  Phone,
  Mail,
  Calendar,
  Users,
  Tag,
  Star
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { getDachaById, formatPrice } from '@/data/mockData';

const paymentMethods = [
  { id: 'click', name: 'Click', icon: Smartphone, color: 'bg-blue-500' },
  { id: 'payme', name: 'Payme', icon: CreditCard, color: 'bg-green-500' },
  { id: 'uzum', name: 'Uzum Bank', icon: Building2, color: 'bg-purple-500' },
  { id: 'card', name: 'Karta', icon: CreditCard, color: 'bg-orange-500' },
];

export function Booking() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dacha = getDachaById(id || '');
  
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('click');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [agreed, setAgreed] = useState(false);
  
  // Form data
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  if (!dacha) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-montserrat font-bold text-2xl text-foreground mb-4">
            Dacha topilmadi
          </h1>
          <Link to="/search">
            <Button className="btn-primary">Dachalarni ko'rish</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Mock booking data (in real app, this would come from state/context)
  const nights = 5;
  const totalPrice = nights * dacha.price;
  const discount = promoApplied ? Math.round(totalPrice * 0.15) : 0;
  const serviceFee = Math.round(totalPrice * 0.1);
  const finalPrice = totalPrice + serviceFee - discount;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'WELCOME15') {
      setPromoApplied(true);
    }
  };

  const handleSubmit = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Process booking
      navigate('/booking/success');
    }
  };

  const steps = [
    { number: 1, title: 'Sanalar', description: 'Bron ma\'lumotlari' },
    { number: 2, title: 'Shaxsiy ma\'lumotlar', description: 'Aloqa ma\'lumotlari' },
    { number: 3, title: 'To\'lov', description: 'To\'lov usuli' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar isScrolled />
      
      <main className="pt-24 pb-16">
        <div className="section-padding">
          <div className="container-custom">
            {/* Back Link */}
            <Link 
              to={`/dacha/${dacha.id}`}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ChevronLeft className="w-5 h-5" />
              Orqaga
            </Link>

            {/* Stepper */}
            <div className="mb-10">
              <div className="flex items-center justify-between">
                {steps.map((s, index) => (
                  <div key={s.number} className="flex items-center flex-1">
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                        step >= s.number
                          ? 'bg-mint text-white'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {step > s.number ? (
                          <Check className="w-5 h-5" />
                        ) : (
                          s.number
                        )}
                      </div>
                      <div className="mt-2 text-center hidden sm:block">
                        <p className={`font-medium text-sm ${
                          step >= s.number ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {s.title}
                        </p>
                        <p className="text-xs text-muted-foreground">{s.description}</p>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`flex-1 h-1 mx-4 ${
                        step > s.number ? 'bg-mint' : 'bg-muted'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Step 1: Dates */}
                {step === 1 && (
                  <div className="bg-card rounded-2xl p-6 shadow-card">
                    <h2 className="font-montserrat font-semibold text-xl mb-6">
                      Bron ma'lumotlari
                    </h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div className="border border-border rounded-xl p-4">
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">Kelish sanasi</span>
                        </div>
                        <p className="font-medium">15-fevral, 2024</p>
                      </div>
                      <div className="border border-border rounded-xl p-4">
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">Ketish sanasi</span>
                        </div>
                        <p className="font-medium">20-fevral, 2024</p>
                      </div>
                    </div>

                    <div className="border border-border rounded-xl p-4 mb-6">
                      <div className="flex items-center gap-2 text-muted-foreground mb-2">
                        <Users className="w-4 h-4" />
                        <span className="text-sm">Mehmonlar soni</span>
                      </div>
                      <p className="font-medium">4 mehmon</p>
                    </div>

                    <Button onClick={handleSubmit} className="w-full btn-primary">
                      Davom etish
                    </Button>
                  </div>
                )}

                {/* Step 2: Personal Info */}
                {step === 2 && (
                  <div className="bg-card rounded-2xl p-6 shadow-card">
                    <h2 className="font-montserrat font-semibold text-xl mb-6">
                      Shaxsiy ma'lumotlar
                    </h2>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">Ism</Label>
                          <div className="relative mt-1.5">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <Input
                              id="firstName"
                              placeholder="Ismingiz"
                              className="pl-10"
                              value={formData.firstName}
                              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="lastName">Familiya</Label>
                          <div className="relative mt-1.5">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <Input
                              id="lastName"
                              placeholder="Familiyangiz"
                              className="pl-10"
                              value={formData.lastName}
                              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="email">Email</Label>
                        <div className="relative mt-1.5">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="email@example.com"
                            className="pl-10"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="phone">Telefon</Label>
                        <div className="relative mt-1.5">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="phone"
                            placeholder="+998 __ ___ __ __"
                            className="pl-10"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                      <Button 
                        variant="outline" 
                        onClick={() => setStep(1)}
                        className="flex-1"
                      >
                        Orqaga
                      </Button>
                      <Button 
                        onClick={handleSubmit} 
                        className="flex-1 btn-primary"
                        disabled={!formData.firstName || !formData.lastName || !formData.phone}
                      >
                        Davom etish
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Payment */}
                {step === 3 && (
                  <div className="space-y-6">
                    {/* Payment Methods */}
                    <div className="bg-card rounded-2xl p-6 shadow-card">
                      <h2 className="font-montserrat font-semibold text-xl mb-6">
                        To'lov usuli
                      </h2>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {paymentMethods.map((method) => (
                          <button
                            key={method.id}
                            onClick={() => setPaymentMethod(method.id)}
                            className={`p-4 rounded-xl border-2 transition-all ${
                              paymentMethod === method.id
                                ? 'border-mint bg-mint/5'
                                : 'border-border hover:border-mint/50'
                            }`}
                          >
                            <div className={`w-10 h-10 ${method.color} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                              <method.icon className="w-5 h-5 text-white" />
                            </div>
                            <p className="text-sm font-medium text-center">{method.name}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Promo Code */}
                    <div className="bg-card rounded-2xl p-6 shadow-card">
                      <h2 className="font-montserrat font-semibold text-xl mb-4">
                        Promo kod
                      </h2>
                      <div className="flex gap-3">
                        <div className="relative flex-1">
                          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            placeholder="Promo kodni kiriting"
                            className="pl-10"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            disabled={promoApplied}
                          />
                        </div>
                        <Button
                          onClick={handleApplyPromo}
                          variant={promoApplied ? 'outline' : 'default'}
                          className={promoApplied ? 'border-success text-success' : 'btn-mint'}
                          disabled={promoApplied || !promoCode}
                        >
                          {promoApplied ? <Check className="w-5 h-5" /> : 'Qo\'llash'}
                        </Button>
                      </div>
                      {promoApplied && (
                        <p className="text-success text-sm mt-2">
                          15% chegirma qo'llandi!
                        </p>
                      )}
                    </div>

                    {/* Agreement */}
                    <div className="bg-card rounded-2xl p-6 shadow-card">
                      <div className="flex items-start gap-3">
                        <Checkbox
                          id="agree"
                          checked={agreed}
                          onCheckedChange={(checked) => setAgreed(checked as boolean)}
                        />
                        <Label htmlFor="agree" className="text-sm leading-relaxed cursor-pointer">
                          Men <Link to="/terms" className="text-mint hover:underline">foydalanish shartlari</Link> va{' '}
                          <Link to="/privacy" className="text-mint hover:underline">maxfiylik siyosati</Link>ni qabul qilaman
                        </Label>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button 
                        variant="outline" 
                        onClick={() => setStep(2)}
                        className="flex-1"
                      >
                        Orqaga
                      </Button>
                      <Button 
                        onClick={handleSubmit} 
                        className="flex-1 btn-primary"
                        disabled={!agreed}
                      >
                        {formatPrice(finalPrice)} so'm to'lash
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-card rounded-2xl p-6 shadow-card">
                  <h3 className="font-montserrat font-semibold text-lg mb-4">
                    Bron xulosasi
                  </h3>

                  {/* Property Preview */}
                  <div className="flex gap-4 mb-6 pb-6 border-b border-border">
                    <img
                      src={dacha.images[0]}
                      alt={dacha.title}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div>
                      <p className="font-medium text-sm line-clamp-2">{dacha.title}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 fill-warning text-warning" />
                        <span className="text-xs">{dacha.rating}</span>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-3 mb-6 pb-6 border-b border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Sanalar</span>
                      <span>15-20 fevral</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Mehmonlar</span>
                      <span>4 mehmon</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Tunlar</span>
                      <span>{nights} tun</span>
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        {formatPrice(dacha.price)} x {nights} kun
                      </span>
                      <span>{formatPrice(totalPrice)} so'm</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Xizmat haqi</span>
                      <span>{formatPrice(serviceFee)} so'm</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex items-center justify-between text-sm text-success">
                        <span>Chegirma</span>
                        <span>-{formatPrice(discount)} so'm</span>
                      </div>
                    )}
                  </div>

                  <Separator className="my-4" />

                  {/* Total */}
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Jami</span>
                    <span className="font-montserrat font-bold text-xl text-foreground">
                      {formatPrice(finalPrice)} so'm
                    </span>
                  </div>

                  {/* Trust Badge */}
                  <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <ShieldCheck className="w-4 h-4 text-success" />
                    <span>Xavfsiz to'lov</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
