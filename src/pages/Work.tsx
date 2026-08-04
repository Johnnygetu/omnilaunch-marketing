import { PageHeader } from '@/components/PageHeader';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';
import { SpotlightCard } from '@/components/SpotlightCard';

function CheckIcon() {
  return (
    <svg className="mt-[3px] h-4 w-4 flex-shrink-0 text-gold-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function ClientMark({ initials, tone }: { initials: string; tone: string }) {
  return (
    <div
      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[10px] font-display text-base font-semibold text-navy-950"
      style={{ background: tone }}
    >
      {initials}
    </div>
  );
}

const CASE_TICKS = [
  'LinkedIn outreach to target decision-makers',
  'Google Ads campaigns for high-intent search traffic',
  'SEO to build long-term organic visibility',
  'Lead magnets and landing pages built for conversion',
  'CRM lead tracking replacing ad hoc follow-up',
];

const TESTIMONIALS = [
  {
    quote: '"We were running everything through WhatsApp and calls with no real system. OmniLaunch set up our CRM and now every lead is tracked from the first contact."',
    name: 'Eyuel',
    role: 'CEO, Cinch Logistics',
    initials: 'CL',
    tone: 'linear-gradient(135deg,#ffcb05,#b38600)',
  },
  {
    quote: '"They took the time to understand how we actually work before suggesting anything. The setup was straightforward and the reporting finally makes sense."',
    name: 'Tihitna',
    role: 'Founder, Blue Ribbon Tax Consultancy',
    initials: 'BR',
    tone: 'linear-gradient(135deg,#3fc2ff,#1a2c4a)',
  },
  {
    quote: '"Professional team. They moved quickly and built something we can actually use day to day."',
    name: 'Naod',
    role: 'Founder, Adera Delivery',
    initials: 'AD',
    tone: 'linear-gradient(135deg,#ffb35c,#b38600)',
  },
];

const CLIENTS = [
  { name: 'Cinch Logistics', desc: 'Freight forwarding & delivery logistics', initials: 'CL', tone: 'linear-gradient(135deg,#ffcb05,#b38600)' },
  { name: 'Blue Ribbon Tax Consultancy', desc: 'Financial services', initials: 'BR', tone: 'linear-gradient(135deg,#3fc2ff,#1a2c4a)' },
  { name: 'Hemlon Energy', desc: 'Energy', initials: 'HE', tone: 'linear-gradient(135deg,#34d399,#1a2c4a)' },
  { name: 'Adera Delivery', desc: 'Delivery & logistics', initials: 'AD', tone: 'linear-gradient(135deg,#ffb35c,#b38600)' },
];

function SectorIcon({ name }: { name: string }) {
  const c = 'w-4 h-4 text-gold-400';
  const map: Record<string, JSX.Element> = {
    exporters: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2C8 6 6 10 6 13a6 6 0 0012 0c0-3-2-7-6-11z" /></svg>,
    realestate: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" /></svg>,
    education: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2 9l10-5 10 5-10 5-10-5z" /><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" /></svg>,
    healthcare: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>,
    financial: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /></svg>,
    manufacturing: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 21V9l6-4 6 4v12M9 21V13h6v8" /><path d="M21 21V13l-3-2" /></svg>,
    tourism: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 21V11l7-6 7 6v10" /><path d="M9 21v-5h6v5" /></svg>,
    automotive: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 17h14M5 17a2 2 0 01-2-2v-2l2-5h14l2 5v2a2 2 0 01-2 2M7 17v2M17 17v2" /></svg>,
    insurance: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l8 4v6c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-4z" /></svg>,
  };
  return map[name] ?? null;
}

const SECTORS = [
  ['Exporters', 'exporters'],
  ['Real Estate', 'realestate'],
  ['Education', 'education'],
  ['Healthcare', 'healthcare'],
  ['Financial Services', 'financial'],
  ['B2B Manufacturing', 'manufacturing'],
  ['Tourism & Hospitality', 'tourism'],
  ['Automotive', 'automotive'],
  ['Insurance', 'insurance'],
] as const;

export function Work() {
  return (
    <>
      <PageHeader
        eyebrow="Case Study"
        title="Cinch Logistics"
        lede="Building a predictable lead generation system for a freight forwarding company."
      />

      {/* Case study hero */}
      <section className="px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <Reveal direction="scale">
            <div className="gradient-border p-1.5">
              <div className="grid gap-14 rounded-[14px] bg-navy-950/40 p-8 sm:p-12 lg:grid-cols-2">
                <div>
                  <Eyebrow>What We Did</Eyebrow>
                  <ul className="space-y-0">
                    {CASE_TICKS.map((t) => (
                      <li key={t} className="flex gap-3.5 border-b border-navy-700 py-3.5 text-[15px] text-ink-300 last:border-b-0">
                        <CheckIcon />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Eyebrow>The Outcome</Eyebrow>
                  <p className="lede">
                    Cinch Logistics moved from relying on referrals and ad hoc outreach to a structured,
                    trackable lead generation system — every inquiry captured, sourced, and followed up
                    through a working CRM instead of getting lost across calls, emails, and WhatsApp.
                  </p>
                  <blockquote className="mt-7 border-l-2 border-gold-400 pl-[22px]">
                    <p className="font-display text-xl font-medium text-ink-0">
                      An active, ongoing engagement — the first proof point for OmniLaunch's shift from
                      social media marketing to full growth systems.
                    </p>
                    <span className="mt-3 block font-mono text-xs tracking-[0.04em] text-ink-500">
                      — OMNILAUNCH, PROJECT NOTES
                    </span>
                  </blockquote>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <SectionHeading eyebrow="In Their Words" title="What clients are saying" />
          <Reveal stagger direction="up" className="mt-16 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <SpotlightCard key={t.name} className="flex flex-col gap-5 p-8">
                <span className="font-display text-4xl leading-none text-gold-400/30">“</span>
                <blockquote className="-mt-4 text-[15px] leading-[1.7] text-ink-300">{t.quote}</blockquote>
                <figcaption className="mt-auto flex items-center gap-3.5">
                  <ClientMark initials={t.initials} tone={t.tone} />
                  <div>
                    <b className="block font-display text-sm">{t.name}</b>
                    <span className="text-[12.5px] text-ink-500">{t.role}</span>
                  </div>
                </figcaption>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Clients */}
      <section className="border-y border-navy-700 bg-navy-900 px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Clients"
            title="Who we're working with"
            lede="Four engagements, four different sectors — all currently signed and onboarding."
          />
          <Reveal stagger direction="up" className="mt-16 grid gap-5 lg:grid-cols-2">
            {CLIENTS.map((c) => (
              <SpotlightCard key={c.name} className="flex items-center gap-4 p-6">
                <ClientMark initials={c.initials} tone={c.tone} />
                <div className="mr-auto">
                  <b className="block font-display text-[15px] font-semibold">{c.name}</b>
                  <span className="text-[12.5px] text-ink-500">{c.desc}</span>
                </div>
                <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-gold-400/25 bg-gold-400/10 px-[9px] py-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-gold-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-400 live-dot" />
                  Signed · Onboarding
                </span>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Sectors */}
      <section className="px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <SectionHeading eyebrow="Sectors We Serve" title="Built to work across industries" />
          <Reveal stagger direction="scale" className="mt-12 flex flex-wrap gap-3">
            {SECTORS.map(([label, icon]) => (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-full border border-navy-700 px-5 py-3 text-sm text-ink-300 transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-gold-500 hover:text-ink-0"
              >
                <SectorIcon name={icon} />
                {label}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-y border-navy-700 bg-navy-900 px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <CtaBand
            eyebrow="Let's Talk"
            title="Want to be the next case study?"
            text="We're ready to build the same kind of system for your business."
            cta="Start a Growth Audit →"
          />
        </div>
      </section>
    </>
  );
}
