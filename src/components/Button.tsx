import { type ReactNode } from 'react';
import { type Route } from '@/lib/router';

type Props = {
  to: Route;
  variant?: 'primary' | 'ghost';
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

export function Button({ to, variant = 'primary', children, className = '' }: Props) {
  return (
    <a
      href={`#${to}`}
      className={`btn btn-${variant} ${className}`}
    >
      {children}
    </a>
  );
}
