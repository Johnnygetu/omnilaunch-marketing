import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-navy-700 px-6 pb-8 pt-16 sm:px-8 lg:px-14">
      <div className="container-site">
        <div className="flex flex-wrap justify-between gap-10 pb-10">
          <div className="max-w-[300px]">
            <div className="mb-4 flex items-center gap-2.5">
              <Logo showWord={false} />
              <span className="font-display text-lg font-semibold">OMNILAUNCH</span>
            </div>
            <p className="text-[13.5px] text-ink-500">
              Growth and lead generation agency based in Addis Ababa, building systems Ethiopian
              businesses actually need.
            </p>
          </div>

          <div className="flex flex-wrap gap-16">
            <div>
              <h4 className="mb-4 font-mono text-[11.5px] uppercase tracking-[0.1em] text-ink-600">
                Site
              </h4>
              <div className="flex flex-col gap-2.5">
                {[
                  ['Home', '#/'],
                  ['Services', '#/services'],
                  ['Process', '#/process'],
                  ['Work', '#/work'],
                ].map(([label, href]) => (
                  <a
                    key={href}
                    href={href}
                    className="text-sm text-ink-500 transition-colors duration-200 hover:text-gold-300"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="mb-4 font-mono text-[11.5px] uppercase tracking-[0.1em] text-ink-600">
                Contact
              </h4>
              <div className="flex flex-col gap-2.5">
                <span className="text-sm text-ink-500">info@omnilaunchmarketing.com</span>
                <span className="text-sm text-ink-500">+251 938 406 881</span>
                <span className="text-sm text-ink-500">Addis Ababa, Ethiopia</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-navy-700 pt-6 text-[12.5px] text-ink-600">
          <span>© 2026 OmniLaunch Marketing. All rights reserved.</span>
          <span>Built for measurable growth.</span>
        </div>
      </div>
    </footer>
  );
}
