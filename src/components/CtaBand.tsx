import { Eyebrow } from './Eyebrow';
import { Reveal } from './Reveal';
import { Button } from './Button';

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  to?: '/contact';
};

export function CtaBand({ eyebrow, title, text, cta, to = '/contact' }: Props) {
  return (
    <Reveal>
      <div className="gradient-border relative overflow-hidden px-8 py-[70px] text-center sm:px-14">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 700px 320px at 20% 0%, rgba(255,203,5,0.18), transparent 65%)',
          }}
        />
        <div className="aurora" />
        <div className="relative">
          <Eyebrow center>{eyebrow}</Eyebrow>
          <h2 className="h-display mb-4 text-[clamp(26px,3.4vw,42px)]">{title}</h2>
          <p className="mx-auto mb-8 max-w-[520px] text-ink-500">{text}</p>
          <Button to={to}>{cta}</Button>
        </div>
      </div>
    </Reveal>
  );
}
