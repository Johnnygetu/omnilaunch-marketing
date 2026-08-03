import { useHashRoute } from '@/lib/router';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { Home } from '@/pages/Home';
import { Services } from '@/pages/Services';
import { Process } from '@/pages/Process';
import { Work } from '@/pages/Work';
import { Contact } from '@/pages/Contact';
import { Thanks } from '@/pages/Thanks';

export default function App() {
  const [route] = useHashRoute();

  return (
    <div className="min-h-screen bg-navy-950">
      <Nav route={route} />
      <main>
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
