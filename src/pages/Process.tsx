import { PageHeader } from '@/components/PageHeader';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { CtaBand } from '@/components/CtaBand';
import { SpotlightCard } from '@/components/SpotlightCard';

const WAYPOINTS = [
  { tag: '01 · Observe', title: 'Research', desc: "Growth audit, customer interviews, and data collection — understanding what's actually happening before proposing anything." },
  { tag: '02 · Map', title: 'Landscape', desc: 'Customer journey, competitor landscape, opportunities, and bottlenecks — where leads are being lost today.' },
  { tag: '03 · Navigate', title: 'Strategy', desc: 'Positioning, growth strategy, acquisition plan, and systems design — the route from here to a predictable pipeline.' },
  { tag: '04 · Ignite', title: 'Execution', desc: 'Campaign execution, lead generation, CRM implementation, and ongoing optimization.' },
];

function DetailIcon({ name }: { name: string }) {
  const c = 'w-[22px] h-[22px]';
  const map: Record<string, JSX.Element> = {
    search: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>,
    map: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 20l-5.5-2V4L9 6m0 14l6-2m-6 2V6m6 12l5.5 2V6L15 4m0 14V4m0 0L9 6" /></svg>,
    rocket: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 11l18-7-7 18-3-8-8-3z" /></svg>,
    sparkles: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" /></svg>,
  };
  return map[name] ?? null;
}

const DETAILS = [
  {
    eyebrow: '01 · Observe',
    title: 'We start by understanding your business, not pitching a package.',
    desc: "A growth audit only works if it's grounded in how your business actually operates — so we look at your website, socials, competitors, sales process, and talk to real customers before recommending anything.",
    icon: 'search',
    produces: 'A Growth Audit Report, a prioritized list of opportunities, and a clear action plan you can act on — with or without us.',
    alt: false,
  },
  {
    eyebrow: '02 · Map',
    title: 'Then we map the terrain — not just your funnel.',
    desc: 'Understanding the full customer journey and competitive landscape tells us where the real bottlenecks are, so effort goes where it actually moves the number.',
    icon: 'map',
    produces: "A clear picture of where your customers actually come from, what's stopping them from converting, and where competitors are winning.",
    alt: true,
  },
  {
    eyebrow: '03 · Navigate',
    title: 'We chart the route — positioning, plan, and systems.',
    desc: 'With the research and landscape in hand, we design the acquisition plan and the systems (CRM, tracking, reporting) it will run on before a single campaign goes live.',
    icon: 'rocket',
    produces: 'A documented acquisition plan and the system architecture — CRM, dashboards, and tracking — ready for launch.',
    alt: false,
  },
  {
    eyebrow: '04 · Ignite',
    title: 'Then we launch — and keep tuning.',
    desc: 'Campaign execution, lead generation, and CRM implementation go live together, with reporting from day one so we know what\'s working and what needs to change.',
    icon: 'sparkles',
    produces: "Live campaigns, a working CRM, and dashboards reporting on what's actually converting — with ongoing optimization built in.",
    alt: true,
  },
];

export function Process() {
  return (
    <>
      <PageHeader
        eyebrow="Our Process"
        title="The O.M.N.I. Framework"
        lede="Every engagement follows the same flight path, from first research to a running growth system — Observe, Map, Navigate, Ignite."
      />

      {/* Route overview */}
      <section className="px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <Reveal className="relative pt-5">
            <div className="absolute left-0 right-0 top-14 z-0 hidden lg:block">
              <svg viewBox="0 0 1000 4" preserveAspectRatio="none" className="h-1 w-full overflow-visible">
                <path d="M0 2 H1000" fill="none" stroke="#25406a" strokeWidth="2" />
                <path d="M0 2 H1000" fill="none" stroke="#ffcb05" strokeWidth="2" strokeDasharray="2000" strokeDashoffset="2000" className="route-fill" />
              </svg>
            </div>
            <div className="relative z-[1] grid gap-9 lg:grid-cols-4">
              {WAYPOINTS.map((w) => (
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
        </div>
      </section>

      {/* Detail sections */}
      {DETAILS.map((d) => (
        <section
          key={d.eyebrow}
          className={`px-6 py-[120px] sm:px-8 lg:px-14 ${d.alt ? 'border-y border-navy-700 bg-navy-900' : ''}`}
        >
          <div className="container-site grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <Eyebrow>{d.eyebrow}</Eyebrow>
              <h2 className="h-display mb-4 text-[clamp(24px,2.8vw,32px)]">{d.title}</h2>
              <p className="lede">{d.desc}</p>
            </Reveal>
            <Reveal>
              <SpotlightCard className="p-8">
                <div className="card-icon"><DetailIcon name={d.icon} /></div>
                <h3 className="mb-2.5 text-lg">What this produces</h3>
                <p className="text-[14.5px] text-ink-500">{d.produces}</p>
              </SpotlightCard>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <CtaBand
            eyebrow="Let's Talk"
            title="Ready to start with Observe?"
            text="Every engagement begins with a growth audit — no commitment required to see where the gaps are."
            cta="Start a Growth Audit →"
          />
        </div>
      </section>
    </>
  );
}
