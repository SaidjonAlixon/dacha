import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  User,
  Heart,
  Calendar,
  LogOut,
  Home,
  Compass,
  Zap,
  Grid
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface NavbarProps {
  isScrolled?: boolean;
}

export function Navbar({ isScrolled = false }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(isScrolled);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Bosh sahifa', href: '/', icon: Home },
    { name: 'Katalog', href: '/search', icon: Grid },
    { name: 'Aksiyalar', href: '/promotions', icon: Zap },
    { name: 'Yangiliklar', href: '/news', icon: Compass },
  ];

  const isTransparent = isHomePage && !scrolled && !mobileMenuOpen;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 py-4 pointer-events-none transition-all duration-500">
      <nav
        className={`pointer-events-auto mx-auto max-w-7xl transition-all duration-500 border
          ${mobileMenuOpen ? 'rounded-3xl' : 'rounded-full'}
          ${isTransparent
            ? 'bg-slate-950/50 backdrop-blur-2xl border-white/20 text-white shadow-[0_8px_32px_rgba(0,0,0,0.3)]'
            : 'bg-background/95 backdrop-blur-xl border-border/50 text-foreground shadow-xl shadow-black/5 dark:shadow-black/40'
          }`}
      >
        <div className="px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-mint via-ocean to-coral rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-md">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="font-montserrat font-bold text-xl tracking-tight hidden sm:block">
                Dacha<span className="text-mint">Book</span>
              </span>
            </Link>

            {/* Desktop Navigation (Center) */}
            <div className="hidden lg:flex items-center justify-center gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all duration-300
                    ${location.pathname === link.href
                      ? (isTransparent ? 'bg-white/20 text-white' : 'bg-mint/10 text-mint')
                      : (isTransparent ? 'hover:bg-white/10 text-white/80 hover:text-white' : 'hover:bg-muted text-muted-foreground hover:text-foreground')
                    }`}
                >
                  <link.icon className="w-4 h-4" />
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-2">
              <ThemeToggle isTransparent={isTransparent} />

              {/* Favorites */}
              <Link to="/favorites" className="hidden sm:block">
                <Button
                  variant="ghost"
                  size="icon"
                  className={`rounded-full transition-colors ${isTransparent ? 'text-white hover:bg-white/20' : 'hover:bg-muted'}`}
                >
                  <Heart className="w-5 h-5" />
                </Button>
              </Link>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className={`flex items-center gap-2 rounded-full pl-3 pr-1 py-1 h-10 border transition-colors
                      ${isTransparent
                        ? 'border-white/20 hover:bg-white/10 text-white'
                        : 'border-border hover:bg-muted text-foreground'
                      }`}
                  >
                    <Menu className="w-4 h-4 hidden sm:block" />
                    <div className="w-8 h-8 bg-gradient-to-br from-ocean to-mint rounded-full flex items-center justify-center transform hover:scale-105 transition-transform">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 glass glass-effect rounded-2xl p-2 mt-2">
                  <DropdownMenuItem asChild className="rounded-xl cursor-pointer">
                    <Link to="/dashboard" className="flex items-center gap-3 py-2">
                      <div className="p-2 bg-primary/10 rounded-lg"><User className="w-4 h-4 text-primary" /></div>
                      <span className="font-medium">Mening kabinetim</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="rounded-xl cursor-pointer">
                    <Link to="/dashboard/bookings" className="flex items-center gap-3 py-2">
                      <div className="p-2 bg-ocean/10 rounded-lg"><Calendar className="w-4 h-4 text-ocean" /></div>
                      <span className="font-medium">Mening bronlarim</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="rounded-xl cursor-pointer">
                    <Link to="/favorites" className="flex items-center gap-3 py-2">
                      <div className="p-2 bg-coral/10 rounded-lg"><Heart className="w-4 h-4 text-coral" /></div>
                      <span className="font-medium">Sevimlilar</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="my-2" />
                  <DropdownMenuItem className="rounded-xl cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10">
                    <div className="flex items-center gap-3 py-1">
                      <div className="p-2 bg-destructive/10 rounded-lg"><LogOut className="w-4 h-4" /></div>
                      <span className="font-medium">Chiqish</span>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className={`lg:hidden rounded-full ${isTransparent ? 'text-white hover:bg-white/20' : 'hover:bg-muted'}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Expandable */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileMenuOpen ? 'max-h-96 opacity-100 border-t border-border/10' : 'max-h-0 opacity-0'}`}>
          <div className="p-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 font-medium
                  ${location.pathname === link.href
                    ? 'bg-mint/10 text-mint'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className={`p-2 rounded-xl ${location.pathname === link.href ? 'bg-mint/20 text-mint' : 'bg-muted text-foreground'}`}>
                  <link.icon className="w-5 h-5" />
                </div>
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
