import { type ReactNode } from 'react';

export function Eyebrow({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <div className={`eyebrow ${center ? 'eyebrow-center' : ''}`}>{children}</div>
  );
}
