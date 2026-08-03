import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { SectionHeading } from '@/components/SectionHeading';
import { CtaBand } from '@/components/CtaBand';
import { Trajectory } from '@/components/Trajectory';
import { AnimatedCounter } from '@/components/AnimatedCounter';

import { SpotlightCard } from '@/components/SpotlightCard';
import { Marquee } from '@/components/Marquee';

const PROBLEMS = [
  { title: 'No Visibility', desc: "Word-of-mouth only reaches so far — customers now search and compare online first.", icon: 'search' },
  { title: 'Lost Inquiries', desc: 'WhatsApp, calls, and web forms go untracked — leads fall through the cracks with no follow-up.', icon: 'mail' },
  { title: 'No Data', desc: 'No record of leads, sources, or conversion rates — decisions get made on instinct alone.', icon: 'database' },
  { title: 'No Predictability', desc: 'Growth depends on referrals and luck, not a repeatable system for acquiring new customers.', icon: 'trending' },
];

const SERVICES = [
  { title: 'Growth Audit', desc: 'A full diagnostic of your website, socials, competitors, and sales process.', icon: 'search', num: '01' },
  { title: 'Lead Generation', desc: 'Outreach, paid search, SEO, and landing pages built to convert.', icon: 'rocket', num: '02' },
  { title: 'CRM & Analytics', desc: 'A working system to track leads, deals, and conversion — HubSpot, Zoho, or Looker Studio.', icon: 'database', num: '03' },
  { title: 'Content & Branding', desc: 'Social management, brand identity, and content that builds trust.', icon: 'sparkles', num: '04' },
];

const WAYPOINTS = [
  { tag: '01 · Observe', title: 'Research', desc: 'Growth audit, customer interviews, and data collection.' },
  { tag: '02 · Map', title: 'Landscape', desc: 'Customer journey, competitors, opportunities, bottlenecks.' },
  { tag: '03 · Navigate', title: 'Strategy', desc: 'Positioning, acquisition plan, and systems design.' },
  { tag: '04 · Ignite', title: 'Execution', desc: 'Campaigns, lead generation, CRM, and optimization.' },
];

const STATS = [
  { value: 1, suffix: ' yr', label: 'In operation' },
  { value: 7, suffix: '', label: 'Team members' },
  { value: 4, suffix: '', label: 'Clients signed' },
  { value: 9, suffix: '+', label: 'Industries' },
];

const CASE_METRICS = [
  { label: 'LinkedIn', sub: 'Decision-maker outreach' },
  { label: 'Google Ads', sub: 'High-intent search traffic' },
  { label: 'SEO', sub: 'Long-term organic visibility' },
];

function Icon({ name }: { name: string }) {
  const c = 'w-[22px] h-[22px]';
  const map: Record<string, JSX.Element> = {
    search: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>,
    mail: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16v16H4z" /><path d="M4 6l8 7 8-7" /></svg>,
    database: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" /><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></svg>,
    trending: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></svg>,
    rocket: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 11l18-7-7 18-3-8-8-3z" /></svg>,
    sparkles: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" /></svg>,
  };
  return map[name] ?? null;
}

export function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <header className="relative mesh-bg overflow-hidden px-6 pb-28 pt-[150px] text-center sm:px-8 lg:px-14 lg:pt-[180px]">
        <Trajectory />
        <div className="container-site relative z-[2]">
          <Reveal>
            <div className="eyebrow eyebrow-center">Addis Ababa, Ethiopia · Growth &amp; Lead Generation</div>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="h-display mx-auto mb-6 max-w-[920px] text-[clamp(38px,5.2vw,72px)]">
              Most Ethiopian businesses are growing <em className="not-italic text-gradient-gold">blind.</em>
              <br />
              We build the systems that fix that.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="lede mx-auto">
              Real growth systems, not guesswork — lead generation, CRM, and reporting built to convert.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button to="/contact">Start a Growth Audit →</Button>
              <Button to="/work" variant="ghost">See Our Work</Button>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <div className="mx-auto mt-16 grid max-w-[640px] grid-cols-2 gap-x-8 gap-y-6 border-t border-navy-700 pt-8 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <b className="block font-mono text-[clamp(22px,3vw,32px)] font-medium text-gold-300">
                    <AnimatedCounter to={s.value} suffix={s.suffix} />
                  </b>
                  <span className="text-[13px] text-ink-500">{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* fade to next section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-navy-950" />
      </header>

      {/* ============ TRUST MARQUEE ============ */}
      <Marquee />

      {/* ============ PROBLEM ============ */}
      <section className="relative px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <SectionHeading
            eyebrow="The Problem"
            title={<>Referrals aren't a <span className="text-gradient-gold">growth strategy.</span></>}
            lede="Without visibility, tracking, or data, growth becomes a matter of luck instead of a repeatable system."
          />
          <Reveal stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEMS.map((p) => (
              <SpotlightCard key={p.title} className="relative p-8">
                <span className="absolute left-0 top-8 bottom-8 w-0.5 rounded bg-amber-400/50" />
                <div className="card-icon"><Icon name={p.icon} /></div>
                <h3 className="mb-2.5 text-lg">{p.title}</h3>
                <p className="text-[14.5px] text-ink-500">{p.desc}</p>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ============ SERVICES TEASER ============ */}
      <section className="border-y border-navy-700 bg-navy-900 px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <SectionHeading
            eyebrow="What We Do"
            title={<>Services built for <span className="text-gradient-gold">measurable growth.</span></>}
            lede="From diagnosis to execution — we build the full system, not just the campaign."
          />
          <Reveal stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <SpotlightCard key={s.title} className="group p-8">
                <div className="mb-5 flex items-center justify-between">
                  <div className="card-icon"><Icon name={s.icon} /></div>
                  <span className="font-mono text-xs text-navy-600 transition-colors duration-300 group-hover:text-gold-600">{s.num}</span>
                </div>
                <h3 className="mb-2.5 text-lg">{s.title}</h3>
                <p className="text-[14.5px] text-ink-500">{s.desc}</p>
              </SpotlightCard>
            ))}
          </Reveal>
          <Reveal>
            <div className="mt-12">
              <Button to="/services" variant="ghost">View all services →</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ PROCESS TEASER ============ */}
      <section className="relative overflow-hidden px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="glow-orb pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 opacity-50" />
        <div className="container-site relative">
          <SectionHeading
            eyebrow="Our Process"
            title={<>The <span className="text-gradient-gold">O.M.N.I.</span> framework.</>}
            lede="Every engagement follows the same flight path — from research to a live, running system."
          />
          <OmniRoute />
        </div>
      </section>

      {/* ============ CASE STUDY TEASER ============ */}
      <section className="border-y border-navy-700 bg-navy-900 px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <Reveal className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow>Case Study</Eyebrow>
              <h2 className="h-display mb-[18px] text-[clamp(26px,3.2vw,38px)]">
                Cinch Logistics — from ad hoc outreach to a <span className="text-gradient-gold">trackable pipeline.</span>
              </h2>
              <p className="lede">
                A freight forwarder that ran on referrals and scattered WhatsApp threads now has every
                inquiry captured, sourced, and followed up through a working CRM.
              </p>
              <div className="mt-7">
                <Button to="/work">Read the case study →</Button>
              </div>
            </div>
            <div className="gradient-border p-1.5">
              <div className="grid grid-cols-3 overflow-hidden rounded-[14px]">
                {CASE_METRICS.map((m, i) => (
                  <div key={m.label} className={`px-5 py-8 text-center ${i !== 0 ? 'border-l border-navy-700' : ''} ${i === 1 ? 'bg-gold-400/5' : ''}`}>
                    <b className="mb-1.5 block font-mono text-[clamp(20px,2.4vw,30px)] font-medium text-gold-300">{m.label}</b>
                    <span className="text-[12px] text-ink-500">{m.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <CtaBand
            eyebrow="Let's Talk"
            title="Let's build your growth system."
            text="From growth audit to a full acquisition system — we're ready when you are."
            cta="Start a Growth Audit →"
          />
        </div>
      </section>
    </>
  );
}

function OmniRoute() {
  return (
    <Reveal className="relative pt-5">
      <div className="absolute left-0 right-0 top-14 z-0 hidden lg:block">
        <svg viewBox="0 0 1000 4" preserveAspectRatio="none" className="h-1 w-full overflow-visible">
          <path d="M0 2 H1000" fill="none" stroke="#25406a" strokeWidth="2" />
          <path d="M0 2 H1000" fill="none" stroke="#ffcb05" strokeWidth="2" strokeDasharray="2000" strokeDashoffset="2000" className="route-fill" />
        </svg>
      </div>
      <div className="relative z-[1] grid gap-9 lg:grid-cols-4">
        {WAYPOINTS.map((w, i) => (
          <div key={w.tag} className="flex flex-col items-start">
            <div className="mb-6 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-navy-950">
              <span className="route-node h-3.5 w-3.5 rounded-full border-2 border-navy-600 bg-navy-950 transition-all duration-500 ease-smooth" />
            </div>
            <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.1em] text-gold-400">{w.tag}</div>
            <h3 className="mb-2.5 text-[19px]">{w.title}</h3>
            <p className="text-sm text-ink-500">{w.desc}</p>
          </div>
        ))}
      </div>
      <style>{`
        .is-visible .route-fill { stroke-dashoffset: 0 !important; transition: stroke-dashoffset 1.4s cubic-bezier(.22,.9,.3,1); }
        .is-visible .route-node { border-color: #ffcb05; background: #ffcb05; box-shadow: 0 0 0 6px rgba(255,203,5,.15); }
      `}</style>
    </Reveal>
  );
}
