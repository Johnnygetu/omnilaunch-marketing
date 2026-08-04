import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Trajectory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    const dot = dotRef.current;
    if (!container || !path || !dot) return;

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const ctx = gsap.context(() => {
      // 1. Draw trajectory path line with GSAP
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 2.2,
        ease: 'power3.out',
        delay: 0.2,
      });

      // 2. Animate rocket dot smoothly along SVG path using GSAP loop
      const obj = { progress: 0 };
      gsap.to(obj, {
        progress: 1,
        duration: 8,
        repeat: -1,
        ease: 'none',
        delay: 1.5,
        onUpdate: () => {
          const pt = path.getPointAtLength(obj.progress * length);
          dot.setAttribute('cx', pt.x.toString());
          dot.setAttribute('cy', pt.y.toString());
          dot.style.opacity = obj.progress > 0.02 && obj.progress < 0.98 ? '1' : '0';
        },
      });

      // 3. Add subtle parallax on scroll
      gsap.to(container, {
        y: 60,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      <svg viewBox="0 0 1280 560" preserveAspectRatio="none" width="100%" height="100%">
        <path
          ref={pathRef}
          className="trajectory-path"
          d="M -40 480 C 220 420, 380 300, 560 260 S 900 120, 1220 60"
        />
        <circle ref={dotRef} className="trajectory-dot" r="5" fill="#ffe066" />
        <g className="trail-dust">
          <circle cx="180" cy="440" r="1.4" fill="#ffcb05" />
          <circle cx="340" cy="360" r="1.1" fill="#ffcb05" />
          <circle cx="520" cy="280" r="1.6" fill="#ffe066" />
          <circle cx="720" cy="190" r="1.2" fill="#ffcb05" />
          <circle cx="940" cy="110" r="1.4" fill="#ffe066" />
          <circle cx="1080" cy="80" r="1" fill="#ffcb05" />
        </g>
      </svg>
    </div>
  );
}
