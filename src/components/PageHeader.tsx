import { useEffect, useRef, type ReactNode } from 'react';
import { Eyebrow } from './Eyebrow';
import { Reveal } from './Reveal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Props = {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  className?: string;
  badge?: string;
};

export function PageHeader({ eyebrow, title, lede, className = '', badge }: Props) {
  const headerRef = useRef<HTMLElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const orb1 = orb1Ref.current;
    const orb2 = orb2Ref.current;
    if (!header || !orb1 || !orb2) return;

    const ctx = gsap.context(() => {
      gsap.to(orb1, {
        y: 80,
        x: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: header,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(orb2, {
        y: -60,
        x: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: header,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, header);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={headerRef}
      className={`relative overflow-hidden border-b border-navy-700 bg-navy-950 px-6 pb-[80px] pt-[175px] sm:px-8 lg:px-14 ${className}`}
    >
      {/* Background layer 1: Subtle tech grid glow */}
      <div className="pointer-events-none absolute inset-0 bg-navy-950 opacity-90" />
      <div className="grid-glow pointer-events-none absolute inset-0 opacity-30" />

      {/* Moving Background Element 1: Floating Gold Ambient Orb */}
      <div
        ref={orb1Ref}
        className="animate-float-slow pointer-events-none absolute -right-24 -top-24 h-[580px] w-[580px] rounded-full blur-[110px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,203,5,0.16) 0%, rgba(7,13,24,0) 70%)',
        }}
      />

      {/* Moving Background Element 2: Reverse Floating Blue Ambient Orb */}
      <div
        ref={orb2Ref}
        className="animate-float-reverse pointer-events-none absolute -left-36 top-1/3 h-[500px] w-[500px] rounded-full blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(37,64,106,0.4) 0%, rgba(7,13,24,0) 70%)',
        }}
      />

      {/* Moving Background Element 3: Gentle Animated Particle Nodes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg className="h-full w-full opacity-35" viewBox="0 0 1200 400" fill="none">
          <circle cx="150" cy="120" r="3" fill="#ffcb05" className="animate-dust-1" />
          <circle cx="480" cy="280" r="2.5" fill="#ffe066" className="animate-dust-2" />
          <circle cx="850" cy="90" r="3.5" fill="#ffcb05" className="animate-dust-3" />
          <circle cx="1050" cy="240" r="2" fill="#25406a" className="animate-dust-1" />
          <circle cx="680" cy="180" r="2" fill="#ffe066" className="animate-dust-2" />
          <path d="M 150 120 L 480 280 M 850 90 L 1050 240" stroke="rgba(255,203,5,0.08)" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      </div>

      {/* Moving Background Element 4: Gliding Aurora Light Line */}
      <div className="aurora pointer-events-none absolute top-0 left-0 right-0 h-[2px] opacity-70" />

      <div className="container-site relative z-10">
        <Reveal direction="blur" duration={0.9}>
          {badge && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-gold-300">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulse" />
              {badge}
            </div>
          )}
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="h-display max-w-[820px] text-[clamp(34px,4.6vw,58px)] leading-[1.08]">{title}</h1>
        </Reveal>
        {lede && (
          <Reveal direction="up" delay={140} duration={0.8}>
            <p className="lede mt-6 max-w-[680px] text-[clamp(16.5px,1.7vw,19.5px)] text-ink-300">{lede}</p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
