import { PageHeader } from '@/components/PageHeader';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { CtaBand } from '@/components/CtaBand';
import { SpotlightCard } from '@/components/SpotlightCard';

function CheckIcon() {
  return (
    <svg className="mt-[3px] h-4 w-4 flex-shrink-0 text-gold-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function CardIcon({ name }: { name: string }) {
  const c = 'w-[22px] h-[22px]';
  const map: Record<string, JSX.Element> = {
    social: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18" /></svg>,
    design: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /></svg>,
    video: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M23 7l-7 5 7 5V7z" /><rect x="1" y="5" width="15" height="14" rx="2" /></svg>,
    strategy: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 19V5a2 2 0 012-2h10l4 4v12a2 2 0 01-2 2H6a2 2 0 01-2-2z" /></svg>,
    case: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" /></svg>,
    landing: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z" /></svg>,
  };
  return map[name] ?? null;
}

const AUDIT_PILLS = [
  'Website & digital presence',
  'Social media performance',
  'Competitor landscape',
  'Lead generation systems',
  'Customer journey',
  'Sales process',
  'SEO & discoverability',
  'Brand positioning',
];

const BRAND_CARDS = [
  { title: 'Brand Strategy', desc: 'Defining what you stand for and why it matters to your buyer.' },
  { title: 'Positioning', desc: 'Where you sit against competitors in the customer\'s mind.' },
  { title: 'Messaging Framework', desc: 'A consistent voice across every channel and touchpoint.' },
  { title: 'Rebranding & Identity', desc: 'Company profiles, presentations, and full identity consultation.' },
];

const CONTENT_CARDS = [
  { icon: 'social', title: 'Social Media Management', desc: 'Consistent, on-brand presence across the channels your customers use.' },
  { icon: 'design', title: 'Graphic Design', desc: 'Visual assets that hold together across every format.' },
  { icon: 'video', title: 'Video Content', desc: 'Motion content built for feed and story placements.' },
  { icon: 'strategy', title: 'Content Strategy', desc: 'A plan for what to say, where, and how often.' },
  { icon: 'case', title: 'Case Studies', desc: 'Proof, told through real client outcomes.' },
  { icon: 'landing', title: 'Landing Page Content', desc: 'Copy engineered for the moment a lead decides to act.' },
];

const LEAD_CARDS = [
  { title: 'Lead Gen Campaigns', desc: 'End-to-end campaigns built around a clear offer.' },
  { title: 'Google Ads', desc: 'Capturing high-intent search traffic as it happens.' },
  { title: 'Meta Ads', desc: 'Targeted reach and retargeting across Facebook & Instagram.' },
  { title: 'LinkedIn Outreach', desc: 'Direct, structured outreach to named decision-makers.' },
  { title: 'Local SEO', desc: 'Getting found by customers searching in your city.' },
  { title: 'Landing Pages & Lead Magnets', desc: 'Pages and offers built to convert, not just inform.' },
  { title: 'Email Capture & Nurturing', desc: 'Turning first contact into a qualified conversation.' },
  { title: 'Conversion Optimization', desc: 'Testing and refining what actually moves the number.' },
];

const CRM_LIST = [
  'CRM setup and implementation',
  'Lead tracking systems',
  'Sales pipeline management',
  'Customer segmentation',
  'Marketing automation',
  'Reporting systems & dashboards',
];

const ANALYTICS = [
  ['Setup', 'Analytics setup & conversion tracking'],
  ['Dashboards', 'KPI dashboards & campaign reporting'],
  ['Insight', 'Performance analysis & growth recommendations'],
];

export function Services() {
  return (
    <>
      <PageHeader
        badge="Full-Stack Acquisition Engine"
        eyebrow="What We Do"
        title={
          <>
            Six systems. One goal —{' '}
            <span className="text-gradient-gold">predictable growth.</span>
          </>
        }
        lede="We don't just manage social accounts or run ads. We build the audit, the acquisition engine, the CRM, and the reporting that ties it all together into one reliable engine."
      />

      {/* 01 Growth Audits */}
      <section className="px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site grid items-start gap-14 lg:grid-cols-2">
          <Reveal direction="left">
            <Eyebrow>01 · Diagnose</Eyebrow>
            <h2 className="h-display mb-4 text-[clamp(24px,2.8vw,34px)]">Growth Audits &amp; Business Diagnostics</h2>
            <p className="lede">
              We analyze your business end-to-end before recommending anything — website, socials,
              competitors, lead systems, customer journey, sales process, SEO, and brand positioning.
            </p>
            <ul className="mt-6 space-y-0">
              {['Growth Audit Report', 'Opportunities & Recommendations', 'Prioritized Action Plan'].map((t) => (
                <li key={t} className="flex gap-3.5 border-b border-navy-700 py-3.5 text-[15px] text-ink-300 last:border-b-0">
                  <CheckIcon />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal stagger direction="scale" className="flex flex-wrap gap-3 self-start lg:pt-2">
            {AUDIT_PILLS.map((p) => (
              <div key={p} className="rounded-full border border-navy-700 px-5 py-3 text-sm text-ink-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-500 hover:text-ink-0">
                {p}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 02 Brand Strategy */}
      <section className="border-y border-navy-700 bg-navy-900 px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site grid items-start gap-14 lg:grid-cols-2">
          <Reveal direction="right" className="order-2 lg:order-2">
            <Eyebrow>02 · Position</Eyebrow>
            <h2 className="h-display mb-4 text-[clamp(24px,2.8vw,34px)]">Brand Strategy &amp; Positioning</h2>
            <p className="lede">
              We help businesses define how they want to be perceived and differentiated in a crowded
              market — from messaging to full rebrands.
            </p>
          </Reveal>
          <Reveal stagger direction="up" className="order-1 grid gap-5 sm:grid-cols-2 lg:order-1">
            {BRAND_CARDS.map((c) => (
              <SpotlightCard key={c.title} className="p-8">
                <h3 className="mb-2.5 text-lg">{c.title}</h3>
                <p className="text-[14.5px] text-ink-500">{c.desc}</p>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 03 Content */}
      <section className="px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <Reveal direction="blur" className="mb-16 max-w-[680px]">
            <Eyebrow>03 · Build Trust</Eyebrow>
            <h2 className="h-display mb-5 text-[clamp(28px,3.6vw,46px)]">Content &amp; Creative Services</h2>
            <p className="lede">Content that communicates value and builds trust before the sales conversation even starts.</p>
          </Reveal>
          <Reveal stagger direction="up" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CONTENT_CARDS.map((c) => (
              <SpotlightCard key={c.title} className="p-8">
                <div className="card-icon"><CardIcon name={c.icon} /></div>
                <h3 className="mb-2.5 text-lg">{c.title}</h3>
                <p className="text-[14.5px] text-ink-500">{c.desc}</p>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 04 Lead Gen */}
      <section className="border-y border-navy-700 bg-navy-900 px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <Reveal direction="blur" className="mb-16 max-w-[680px]">
            <Eyebrow>04 · Acquire</Eyebrow>
            <h2 className="h-display mb-5 text-[clamp(28px,3.6vw,46px)]">Lead Generation &amp; Customer Acquisition</h2>
            <p className="lede">Systems that consistently generate qualified leads — not one-off campaigns.</p>
          </Reveal>
          <Reveal stagger direction="up" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEAD_CARDS.map((c) => (
              <SpotlightCard key={c.title} className="p-7">
                <h3 className="mb-2.5 text-lg">{c.title}</h3>
                <p className="text-[14.5px] text-ink-500">{c.desc}</p>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 05 CRM */}
      <section className="px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="left">
            <Eyebrow>05 · Organize</Eyebrow>
            <h2 className="h-display mb-4 text-[clamp(24px,2.8vw,34px)]">CRM &amp; Growth Systems</h2>
            <p className="lede">
              We help businesses organize and manage customer relationships so no inquiry gets lost
              between a call, an email, and a WhatsApp thread.
            </p>
          </Reveal>
          <Reveal direction="right">
            <ul className="space-y-0">
              {CRM_LIST.map((t) => (
                <li key={t} className="flex gap-3.5 border-b border-navy-700 py-3.5 text-[15px] text-ink-300 last:border-b-0">
                  <CheckIcon />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 06 Analytics */}
      <section className="border-y border-navy-700 bg-navy-900 px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <Reveal direction="blur" className="mb-16 max-w-[680px]">
            <Eyebrow>06 · Measure</Eyebrow>
            <h2 className="h-display mb-5 text-[clamp(28px,3.6vw,46px)]">Analytics &amp; Performance Reporting</h2>
            <p className="lede">Helping businesses make data-driven decisions instead of guessing what's working.</p>
          </Reveal>
          <Reveal direction="scale">
            <div className="gradient-border p-1.5">
              <div className="flex flex-wrap overflow-hidden rounded-[14px]">
                {ANALYTICS.map(([b, s], i) => (
                  <div
                    key={b}
                    className={`flex-1 px-7 py-9 ${i !== 0 ? 'border-l border-navy-700' : ''}`}
                  >
                    <b className="mb-1.5 block font-mono text-[34px] font-medium text-gold-300">{b}</b>
                    <span className="text-[13.5px] text-ink-500">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <CtaBand
            eyebrow="Ready When You Are"
            title="Not sure which service you need?"
            text="Start with a Growth Audit — we'll tell you exactly where the gaps are and what to fix first."
            cta="Start a Growth Audit →"
          />
        </div>
      </section>
    </>
  );
}
