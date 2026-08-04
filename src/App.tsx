import { useHashRoute } from '@/lib/router';
import { useLenis } from '@/lib/lenis';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { CursorGlow } from '@/components/CursorGlow';
import { Home } from '@/pages/Home';
import { Services } from '@/pages/Services';
import { Process } from '@/pages/Process';
import { Work } from '@/pages/Work';
import { Contact } from '@/pages/Contact';
import { Thanks } from '@/pages/Thanks';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function App() {
  const [route] = useHashRoute();
  useLenis(route);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (mainRef.current) {
      gsap.fromTo(
        mainRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, [route]);

  return (
    <div className="min-h-screen bg-navy-950">
      <CursorGlow />
      <Nav route={route} />
      <main ref={mainRef}>
        {route === '/' && <Home />}
        {route === '/services' && <Services />}
        {route === '/process' && <Process />}
        {route === '/work' && <Work />}
        {route === '/contact' && <Contact />}
        {route === '/thanks' && <Thanks />}
      </main>
      <Footer />
    </div>
  );
}
