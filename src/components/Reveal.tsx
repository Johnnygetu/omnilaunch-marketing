import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type RevealProps = {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'blur';
  as?: 'div' | 'section' | 'ul' | 'li' | 'header' | 'article';
  delay?: number; // in milliseconds
  duration?: number; // in seconds
  distance?: number;
};

export function Reveal({
  children,
  className = '',
  stagger = false,
  direction = 'up',
  as = 'div',
  delay = 0,
  duration = 0.85,
  distance = 32,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      let fromVars: gsap.TweenVars = { opacity: 0 };
      let toVars: gsap.TweenVars = {
        opacity: 1,
        ease: 'power3.out',
        duration: duration,
        delay: delay > 0 ? delay / 1000 : 0,
      };

      switch (direction) {
        case 'up':
          fromVars.y = distance;
          toVars.y = 0;
          break;
        case 'down':
          fromVars.y = -distance;
          toVars.y = 0;
          break;
        case 'left':
          fromVars.x = distance;
          toVars.x = 0;
          break;
        case 'right':
          fromVars.x = -distance;
          toVars.x = 0;
          break;
        case 'scale':
          fromVars.scale = 0.92;
          toVars.scale = 1;
          break;
        case 'blur':
          fromVars.y = distance;
          fromVars.filter = 'blur(10px)';
          toVars.y = 0;
          toVars.filter = 'blur(0px)';
          break;
      }

      if (stagger) {
        const targets = el.children.length > 0 ? Array.from(el.children) : [el];
        gsap.fromTo(targets, fromVars, {
          ...toVars,
          stagger: 0.1,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      } else {
        gsap.fromTo(el, fromVars, {
          ...toVars,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      }
    }, ref);

    return () => ctx.revert();
  }, [direction, delay, duration, distance, stagger]);

  const Tag = as as any;

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
