import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function CursorGlow() {
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = followerRef.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX - 160);
      yTo(e.clientY - 160);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={followerRef}
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-80 w-80 rounded-full bg-radial from-gold-400/10 via-gold-400/2 to-transparent blur-3xl lg:block"
      style={{ transform: 'translate3d(-500px, -500px, 0)' }}
      aria-hidden="true"
    />
  );
}
