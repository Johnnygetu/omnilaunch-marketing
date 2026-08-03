import { type ReactNode } from 'react';
import { useReveal } from '@/lib/hooks';

type RevealProps = {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
  as?: 'div' | 'section' | 'ul' | 'li' | 'header';
  delay?: number;
};

export function Reveal({ children, className = '', stagger = false, as = 'div', delay }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Tag = as as 'div';
  return (
    <Tag
      ref={ref}
      className={`${stagger ? 'reveal-stagger' : 'reveal'} ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
