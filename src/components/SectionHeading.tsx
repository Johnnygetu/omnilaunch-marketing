import { type ReactNode } from 'react';
import { Eyebrow } from './Eyebrow';
import { Reveal } from './Reveal';

type Props = {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  className?: string;
  center?: boolean;
};

export function SectionHeading({ eyebrow, title, lede, className = '', center = false }: Props) {
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-[680px] ${className}`}>
      <Eyebrow center={center}>{eyebrow}</Eyebrow>
      <h2 className="h-display text-[clamp(28px,3.6vw,46px)] mb-5">{title}</h2>
      {lede && <p className={`lede ${center ? 'mx-auto' : ''}`}>{lede}</p>}
    </Reveal>
  );
}
