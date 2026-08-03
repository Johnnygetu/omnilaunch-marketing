import { useRef, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
};

export function SpotlightCard({ children, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onMouseMove={onMove} className={`spotlight glass glass-hover rounded-card ${className}`}>
      {children}
    </div>
  );
}
