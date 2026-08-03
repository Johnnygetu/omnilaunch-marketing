import { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { type Route } from '@/lib/router';
import { useScrolled, useScrollProgress } from '@/lib/hooks';

const LINKS: { label: string; route: Route }[] = [
  { label: 'Home', route: '/' },
  { label: 'Services', route: '/services' },
  { label: 'Process', route: '/process' },
  { label: 'Work', route: '/work' },
  { label: 'Contact', route: '/contact' },
];

export function Nav({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const progress = useScrollProgress();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <div
        className="fixed left-0 top-0 z-[101] h-0.5 bg-gradient-to-r from-gold-600 to-gold-300 transition-[width] duration-100"
        style={{ width: `${progress * 100}%` }}
      />
      <nav
        className={`fixed left-0 right-0 top-0 z-[100] flex items-center justify-between px-6 transition-all duration-300 ease-smooth sm:px-8 lg:px-14 ${
          scrolled
            ? 'border-b border-white/[0.06] bg-[rgba(7,13,24,0.88)] py-3 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-[rgba(7,13,24,0.55)] py-5 backdrop-bl-xl backdrop-saturate-140'
        }`}
      >
        <a href="#/" onClick={() => setOpen(false)} className="shrink-0">
          <Logo />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.route}>
              <a
                href={`#${l.route}`}
                className={`nav-link ${route === l.route ? 'text-gold-300' : ''}`}
              >
                {l.label}
                {route === l.route && (
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-gold-400" />
                )}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#/contact"
              className="rounded-full border border-gold-400 bg-gold-400 px-[18px] py-2.5 font-mono text-xs uppercase tracking-[0.06em] text-navy-950 transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-[0_8px_24px_rgba(255,203,5,0.28)]"
            >
              Start a Growth Audit
            </a>
          </li>
        </ul>

        <button
          className="z-[100] flex flex-col gap-[5px] border-none bg-transparent p-1.5 lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={`h-0.5 w-[22px] bg-ink-0 transition-all duration-300 ${
              open ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span className={`h-0.5 w-[22px] bg-ink-0 transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span
            className={`h-0.5 w-[22px] bg-ink-0 transition-all duration-300 ${
              open ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed right-0 top-0 z-[99] flex h-[100dvh] w-[min(78vw,320px)] flex-col items-start justify-center gap-7 border-l border-navy-700 bg-navy-900 px-10 transition-transform duration-400 ease-smooth lg:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {LINKS.map((l) => (
          <a
            key={l.route}
            href={`#${l.route}`}
            onClick={() => setOpen(false)}
            className={`font-mono text-base uppercase tracking-[0.08em] ${
              route === l.route ? 'text-gold-300' : 'text-ink-500'
            }`}
          >
            {l.label}
          </a>
        ))}
        <a
          href="#/contact"
          onClick={() => setOpen(false)}
          className="mt-2 rounded-full border border-gold-400 bg-gold-400 px-5 py-2.5 font-mono text-sm uppercase tracking-[0.06em] text-navy-950"
        >
          Start a Growth Audit
        </a>
      </div>
    </>
  );
}
