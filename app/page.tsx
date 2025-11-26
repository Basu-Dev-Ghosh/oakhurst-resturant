import Navigation from '@/app/components/layout/Navigation';
import Footer from '@/app/components/layout/Footer';
import Hero from '@/app/components/sections/Hero';
import About from '@/app/components/sections/About';
import MenuHighlights from '@/app/components/sections/MenuHighlights';
import Gallery from '@/app/components/sections/Gallery';
import Testimonials from '@/app/components/sections/Testimonials';
import Location from '@/app/components/sections/Location';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <MenuHighlights />
        <Gallery />
        <Testimonials />
        <Location />
      </main>
      <Footer />
    </>
  );
}
