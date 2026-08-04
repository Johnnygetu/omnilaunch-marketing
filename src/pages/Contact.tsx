import { useState, type FormEvent } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Eyebrow } from '@/components/Eyebrow';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { SpotlightCard } from '@/components/SpotlightCard';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const CONTACT_ROWS = [
  {
    label: 'Email',
    value: 'info@omnilaunchmarketing.com',
    href: 'mailto:info@omnilaunchmarketing.com',
    icon: 'mail',
  },
  {
    label: 'Phone',
    value: '+251 938 406 881',
    href: 'tel:+251938406881',
    icon: 'phone',
  },
  {
    label: 'Location',
    value: 'Addis Ababa, Ethiopia',
    icon: 'pin',
  },
];

function ContactIcon({ name }: { name: string }) {
  const c = 'w-5 h-5 text-gold-400';
  const map: Record<string, JSX.Element> = {
    mail: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16v16H4z" /><path d="M4 6l8 7 8-7" /></svg>,
    phone: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .3 2 .6 2.9a2 2 0 01-.4 2.1L8 10a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.9.5 2.9.6a2 2 0 011.7 2z" /></svg>,
    pin: <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s7-6.3 7-12a7 7 0 10-14 0c0 5.7 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>,
  };
  return map[name] ?? null;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', business: '', contact: '', challenge: '' });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', business: '', contact: '', challenge: '' });
    }, 600);
  };

  return (
    <>
      <PageHeader
        eyebrow="Let's Talk"
        title="Let's build your growth system."
        lede="From growth audit to a full acquisition system — we're ready when you are."
      />

      <section className="px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site grid items-start gap-14 lg:grid-cols-2">
          {/* Left: contact info */}
          <Reveal direction="left">
            <Eyebrow>Get in Touch</Eyebrow>
            <h2 className="h-display mb-7 text-[clamp(24px,2.8vw,32px)]">Tell us where growth feels stuck.</h2>
            <div className="grid gap-4">
              {CONTACT_ROWS.map((row) => {
                const inner = (
                  <div className="flex items-center gap-4 rounded-card border border-navy-700 bg-navy-800 p-7 transition-all duration-300 ease-smooth hover:-translate-y-1 hover:border-gold-600">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[10px] bg-gold-400/10">
                      <ContactIcon name={row.icon} />
                    </div>
                    <div>
                      <b className="block font-display text-[15px] font-semibold">{row.label}</b>
                      <span className="text-[12.5px] text-ink-500">{row.value}</span>
                    </div>
                  </div>
                );
                return row.href ? (
                  <a key={row.label} href={row.href} className="block">
                    {inner}
                  </a>
                ) : (
                  <div key={row.label}>{inner}</div>
                );
              })}
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal direction="right">
            <div className="gradient-border p-1.5">
              <div className="rounded-[14px] bg-navy-950/40 p-8 sm:p-10">
              <Eyebrow>Start a Growth Audit</Eyebrow>
              {status === 'success' ? (
                <div className="flex flex-col items-start gap-3 py-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="h-display text-2xl">Request received.</h3>
                  <p className="text-ink-300">
                    Thanks — we'll be in touch shortly to schedule your growth audit.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="btn btn-ghost mt-2"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-[18px]">
                  <div>
                    <label className="field-label">
                      Name
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Your full name"
                        value={form.name}
                        onChange={update('name')}
                        className="field-input"
                      />
                    </label>
                  </div>
                  <div>
                    <label className="field-label">
                      Business
                      <input
                        type="text"
                        name="business"
                        placeholder="Company name"
                        value={form.business}
                        onChange={update('business')}
                        className="field-input"
                      />
                    </label>
                  </div>
                  <div>
                    <label className="field-label">
                      Email or phone
                      <input
                        type="text"
                        name="contact"
                        required
                        placeholder="How should we reach you?"
                        value={form.contact}
                        onChange={update('contact')}
                        className="field-input"
                      />
                    </label>
                  </div>
                  <div>
                    <label className="field-label">
                      What's your biggest growth challenge?
                      <textarea
                        rows={3}
                        name="challenge"
                        placeholder="Tell us where growth feels stuck."
                        value={form.challenge}
                        onChange={update('challenge')}
                        className="field-input resize-vertical"
                      />
                    </label>
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                      <AlertCircle className="h-4 w-4 flex-shrink-0" />
                      Something went wrong sending your request. Please try again or email us directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      'Request a Growth Audit →'
                    )}
                  </button>
                </form>
              )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TEAM */}
      <section className="border-y border-navy-700 bg-navy-900 px-6 py-[120px] sm:px-8 lg:px-14">
        <div className="container-site">
          <Reveal direction="blur" className="mb-16 max-w-[680px]">
            <Eyebrow>The Team</Eyebrow>
            <h2 className="h-display text-[clamp(28px,3.6vw,46px)]">Small team, real capacity</h2>
          </Reveal>

          <Reveal direction="scale" className="mb-6">
            <SpotlightCard className="flex flex-col items-center gap-6 p-7 sm:flex-row sm:text-left">
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full font-display text-[22px] font-semibold text-navy-950" style={{ background: 'linear-gradient(135deg,#e6b400,#1a2c4a)' }}>
                YA
              </div>
              <div className="text-center sm:text-left">
                <h3 className="mb-1 text-[19px]">Yosef Ayele</h3>
                <div className="eyebrow mb-2.5">Founder &amp; Lead</div>
                <p className="text-[14.5px] text-ink-500">
                  Leads strategy, client relationships, and delivery across every engagement.
                </p>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal stagger direction="up" className="grid gap-6 lg:grid-cols-2">
            <SpotlightCard className="p-8">
              <div className="card-icon">
                <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></svg>
              </div>
              <h3 className="mb-2.5 text-lg">3 Developers</h3>
              <p className="text-[14.5px] text-ink-500">Build the internal tools, dashboards, and systems that power client campaigns.</p>
            </SpotlightCard>
            <SpotlightCard className="p-8">
              <div className="card-icon">
                <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 11l18-7-7 18-3-8-8-3z" /></svg>
              </div>
              <h3 className="mb-2.5 text-lg">3 Marketing Specialists</h3>
              <p className="text-[14.5px] text-ink-500">Run campaigns, content, and outreach across every client engagement.</p>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>
    </>
  );
}
