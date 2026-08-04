import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WAYPOINTS = [
  { tag: '01 · Observe', title: 'Research', desc: 'Growth audit, customer interviews, and data collection.' },
  { tag: '02 · Map', title: 'Landscape', desc: 'Customer journey, competitors, opportunities, bottlenecks.' },
  { tag: '03 · Navigate', title: 'Strategy', desc: 'Positioning, acquisition plan, and systems design.' },
  { tag: '04 · Ignite', title: 'Execution', desc: 'Campaigns, lead generation, CRM, and optimization.' },
];

export function OmniRoute() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const nodesRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    const path = pathRef.current;
    if (!container || !path) return;

    const ctx = gsap.context(() => {
      const length = path.getTotalLength() || 1000;
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          once: true,
        },
      });

      // Animate line fill
      tl.to(path, {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: 'power2.inOut',
      });

      // Sequentially activate nodes
      nodesRef.current.forEach((node, i) => {
        if (!node) return;
        tl.to(
          node,
          {
            borderColor: '#ffcb05',
            backgroundColor: '#ffcb05',
            boxShadow: '0 0 0 6px rgba(255,203,5,0.22)',
            duration: 0.3,
            ease: 'back.out(1.7)',
          },
          i * 0.3
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative pt-5">
      <div className="absolute left-0 right-0 top-14 z-0 hidden lg:block">
        <svg viewBox="0 0 1000 4" preserveAspectRatio="none" className="h-1 w-full overflow-visible">
          <path d="M0 2 H1000" fill="none" stroke="#25406a" strokeWidth="2" />
          <path ref={pathRef} d="M0 2 H1000" fill="none" stroke="#ffcb05" strokeWidth="2.5" />
        </svg>
      </div>
      <div className="relative z-[1] grid gap-9 lg:grid-cols-4">
        {WAYPOINTS.map((w, i) => (
          <div key={w.tag} className="flex flex-col items-start">
            <div className="mb-6 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-navy-950">
              <span
                ref={(el) => (nodesRef.current[i] = el)}
                className="h-3.5 w-3.5 rounded-full border-2 border-navy-600 bg-navy-950 transition-colors duration-300"
              />
            </div>
            <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.1em] text-gold-400">{w.tag}</div>
            <h3 className="mb-2.5 text-[19px]">{w.title}</h3>
            <p className="text-sm text-ink-500">{w.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
