import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';

interface SearchBarProps {
  variant?: 'hero' | 'default';
  className?: string;
}

export function SearchBar({ variant = 'default', className = '' }: SearchBarProps) {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(2);
  const [isOpen, setIsOpen] = useState(false);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location) params.append('location', location);
    if (checkIn) params.append('checkIn', checkIn.toISOString());
    if (checkOut) params.append('checkOut', checkOut.toISOString());
    params.append('guests', guests.toString());

    navigate(`/search?${params.toString()}`);
  };

  const isHero = variant === 'hero';

  return (
    <div
      className={`${isHero
        ? 'bg-white/95 dark:bg-slate-900/90 backdrop-blur-2xl rounded-2xl p-2 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/40 dark:border-white/20 relative z-20'
        : 'bg-card rounded-xl shadow-card p-2'
        } ${className}`}
    >
      <div className={`flex flex-col ${isHero ? 'lg:flex-row' : 'md:flex-row'} gap-2`}>
        {/* Location Input */}
        <div className={`flex-1 ${isHero ? 'lg:border-r lg:border-border' : 'md:border-r md:border-border'}`}>
          <div className="flex items-center gap-3 px-4 py-3">
            <MapPin className="w-5 h-5 text-mint" />
            <div className="flex-1">
              <label className="text-xs font-medium block mb-1 text-muted-foreground">
                Qayerga?
              </label>
              <Input
                type="text"
                placeholder="Shahar yoki hudud"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="border-0 p-0 h-auto focus-visible:ring-0 text-sm font-medium placeholder:font-normal bg-transparent text-foreground placeholder-muted-foreground"
              />
            </div>
          </div>
        </div>

        {/* Check-in Date */}
        <div className={`flex-1 ${isHero ? 'lg:border-r lg:border-border' : 'md:border-r md:border-border'}`}>
          <Popover>
            <PopoverTrigger asChild>
              <div className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                <Calendar className="w-5 h-5 text-mint" />
                <div className="flex-1 text-left">
                  <label className="text-xs font-medium block mb-1 text-muted-foreground">
                    Qachon?
                  </label>
                  <span className="text-sm font-medium text-foreground">
                    {checkIn ? checkIn.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short' }) : 'Kelish sanasi'}
                  </span>
                </div>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={checkIn}
                onSelect={setCheckIn}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Check-out Date */}
        <div className={`flex-1 ${isHero ? 'lg:border-r lg:border-border' : 'md:border-r md:border-border'}`}>
          <Popover>
            <PopoverTrigger asChild>
              <div className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                <Calendar className="w-5 h-5 text-mint" />
                <div className="flex-1 text-left">
                  <label className="text-xs font-medium block mb-1 text-muted-foreground">
                    Qadar?
                  </label>
                  <span className="text-sm font-medium text-foreground">
                    {checkOut ? checkOut.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short' }) : 'Ketish sanasi'}
                  </span>
                </div>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <CalendarComponent
                mode="single"
                selected={checkOut}
                onSelect={setCheckOut}
                disabled={(date) => date <= (checkIn || new Date())}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Guests */}
        <div className="flex-1">
          <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
              <div className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                <Users className="w-5 h-5 text-mint" />
                <div className="flex-1 text-left">
                  <label className="text-xs font-medium block mb-1 text-muted-foreground">
                    Kimlar?
                  </label>
                  <span className="text-sm font-medium text-foreground">
                    {guests} mehmon
                  </span>
                </div>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-56" align="end">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Mehmonlar soni</span>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      disabled={guests <= 1}
                    >
                      -
                    </Button>
                    <span className="w-6 text-center font-medium">{guests}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-full"
                      onClick={() => setGuests(Math.min(20, guests + 1))}
                      disabled={guests >= 20}
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Search Button */}
        <div className="p-1">
          <Button
            onClick={handleSearch}
            className={`w-full ${isHero ? 'lg:w-auto' : 'md:w-auto'} h-full min-h-[52px] px-6 ${isHero
              ? 'bg-mint hover:bg-mint-dark text-white'
              : 'btn-primary'
              }`}
          >
            <Search className="w-5 h-5 mr-2" />
            <span className={isHero ? 'hidden lg:inline' : 'hidden md:inline'}>Qidirish</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
