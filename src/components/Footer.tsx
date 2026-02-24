import { Link } from 'react-router-dom';
import {
  Home,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Send,
  Info,
  Users,
  Briefcase,
  FileText,
  HelpCircle,
  Shield,
  FileCheck,
  MessageCircle,
  PlusCircle,
  Key,
  FolderOpen,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'Biz haqimizda', href: '/about', icon: Info },
      { name: 'Jamoa', href: '/team', icon: Users },
      { name: 'Karyera', href: '/careers', icon: Briefcase },
      { name: 'Blog', href: '/blog', icon: FileText },
    ],
    support: [
      { name: 'Yordam markazi', href: '/help', icon: HelpCircle },
      { name: 'Xavfsizlik', href: '/safety', icon: Shield },
      { name: 'Qoidalar', href: '/rules', icon: FileCheck },
      { name: 'Aloqa', href: '/contact', icon: MessageCircle },
    ],
    hosting: [
      { name: "Dachangizni qo'shing", href: '/host', icon: PlusCircle },
      { name: "Ega bo'lish", href: '/become-host', icon: Key },
      { name: 'Resurslar', href: '/resources', icon: FolderOpen },
      { name: 'Forum', href: '/forum', icon: MessageSquare },
    ],
  };

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
    { name: 'YouTube', icon: Youtube, href: '#' },
  ];

  return (
    <footer className="bg-ocean text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="section-padding py-12">
          <div className="container-custom">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="text-center lg:text-left">
                <h3 className="font-montserrat font-bold text-2xl mb-2">
                  Yangiliklardan xabardor bo'ling
                </h3>
                <p className="text-white/70">
                  Eng yaxshi takliflar va maxsus chegirmalar haqida birinchi bo'lib bilib oling
                </p>
              </div>
              <div className="flex gap-3 w-full lg:w-auto">
                <div className="relative flex-1 lg:w-80">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <Input
                    type="email"
                    placeholder="Email manzilingiz"
                    className="pl-12 h-12 bg-card/10 border-white/20 text-white placeholder:text-white/50 rounded-xl focus:bg-card/20"
                  />
                </div>
                <Button className="h-12 px-6 bg-mint hover:bg-mint-dark text-white rounded-xl">
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="section-padding py-12 lg:py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-mint to-coral rounded-xl flex items-center justify-center">
                  <Home className="w-5 h-5 text-white" />
                </div>
                <span className="font-montserrat font-bold text-xl">
                  Dacha<span className="text-mint">Book</span>
                </span>
              </Link>
              <p className="text-white/70 mb-6 max-w-sm">
                O'zbekiston va MDH mamlakatlarida eng yaxshi dachalarni toping va bron qiling.
                Ishonchli, tezkor va qulay xizmat.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-white/70">
                  <Phone className="w-5 h-5 text-mint" />
                  <span>+998 71 200 00 00</span>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <Mail className="w-5 h-5 text-mint" />
                  <span>info@dachabook.uz</span>
                </div>
                <div className="flex items-center gap-3 text-white/70">
                  <MapPin className="w-5 h-5 text-mint" />
                  <span>Toshkent, O'zbekiston</span>
                </div>
              </div>
            </div>

            {/* Links Columns */}
            <div>
              <h4 className="font-montserrat font-semibold text-lg mb-4">Kompaniya</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="group flex items-center gap-2 text-white/70 hover:text-mint transition-colors"
                    >
                      <link.icon className="w-4 h-4 text-white/50 group-hover:text-mint transition-colors" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-montserrat font-semibold text-lg mb-4">Qo'llab-quvvatlash</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="group flex items-center gap-2 text-white/70 hover:text-mint transition-colors"
                    >
                      <link.icon className="w-4 h-4 text-white/50 group-hover:text-mint transition-colors" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-montserrat font-semibold text-lg mb-4">Egalar uchun</h4>
              <ul className="space-y-3">
                {footerLinks.hosting.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="group flex items-center gap-2 text-white/70 hover:text-mint transition-colors"
                    >
                      <link.icon className="w-4 h-4 text-white/50 group-hover:text-mint transition-colors" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="section-padding py-6">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-white/50 text-sm text-center md:text-left">
                {currentYear} DachaBook. Barcha huquqlar himoyalangan.
              </p>
              <div className="flex items-center gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-card/10 flex items-center justify-center text-white/70 hover:bg-mint hover:text-white transition-all"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
