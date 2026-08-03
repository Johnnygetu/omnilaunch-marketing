import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { CheckCircle2 } from 'lucide-react';

export function Thanks() {
  return (
    <section className="flex min-h-[80vh] items-center px-6 pt-[140px] sm:px-8 lg:px-14">
      <div className="container-site">
        <Reveal className="mx-auto max-w-[560px] text-center">
          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="h-display mb-4 text-[clamp(32px,4vw,48px)]">Request received.</h1>
          <p className="lede mx-auto mb-8">
            Thanks — we'll be in touch shortly to schedule your growth audit. In the meantime, feel free
            to explore our work and process.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/work">See Our Work</Button>
            <Button to="/" variant="ghost">Back to Home</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
