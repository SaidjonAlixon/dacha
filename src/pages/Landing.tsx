import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/sections/Hero';
import { Categories } from '@/sections/Categories';
import { TopProperties } from '@/sections/TopProperties';
import { Features } from '@/sections/Features';
import { Promotions } from '@/sections/Promotions';
import { Reviews } from '@/sections/Reviews';
import { Blog } from '@/sections/Blog';
import { CTA } from '@/sections/CTA';

export function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <TopProperties />
        <Features />
        <Promotions />
        <Reviews />
        <Blog />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
