import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import type { SchoolProfile } from '../types/school';

export interface NavItem {
  id: string;
  label: string;
  code: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', code: '01' },
  { id: 'about', label: 'Leadership', code: '02' },
  { id: 'programs', label: 'Academics', code: '03' },
  { id: 'campus', label: 'Campus Life', code: '04' },
  { id: 'location', label: 'Location', code: '05' },
  { id: 'enquire', label: 'Admissions', code: '06' },
];

interface NavbarProps {
  school: SchoolProfile;
  activeSection: string;
}

export function Navbar({ school, activeSection }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <header className="sticky top-0 z-40 bg-paper border-b border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <a href="#overview" className="flex items-center gap-3 min-w-0 group">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-seal border border-ochre p-0.5 shrink-0 overflow-hidden">
            <img
              src="/assets/school-crest.png"
              alt="Shivaay International School Crest"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="min-w-0">
            <div className="font-display font-semibold text-base sm:text-lg text-ink leading-tight truncate group-hover:text-primary transition-colors">
              {school.name}
            </div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-muted truncate">
              Shankarpur · Forbesganj · Araria
            </div>
          </div>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? 'location' : undefined}
                className={`px-3 py-2 text-sm font-medium transition-colors border-b-2 ${
                  active
                    ? 'border-primary text-primary font-semibold'
                    : 'border-transparent text-muted hover:text-ink hover:border-border'
                }`}
              >
                <span className="font-mono text-[10px] mr-1 text-ochre">{item.code}</span>
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#enquire"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold border border-ink hover:bg-deep transition-colors"
          >
            Admissions Enquiry
          </a>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-ink bg-card text-ink hover:bg-surface"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-ink/70"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile Navigation"
            className="relative w-full max-w-xs bg-paper border-l border-ink h-full flex flex-col justify-between p-6 z-10 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/school-crest.png"
                    alt="School Crest"
                    className="w-9 h-9 rounded-full border border-ochre bg-seal"
                  />
                  <div>
                    <div className="font-display font-semibold text-sm text-ink">
                      {school.shortName}
                    </div>
                    <div className="font-mono text-[10px] text-muted uppercase">
                      Shankarpur · 854318
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 inline-flex items-center justify-center border border-ink bg-card text-ink"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ul className="mt-5 divide-y divide-border border-b border-border">
                {NAV_ITEMS.map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex items-center justify-between py-3.5 text-base font-medium ${
                          active ? 'text-primary font-semibold' : 'text-ink'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-ochre">{item.code}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-6 space-y-3">
              <div className="p-3.5 bg-surface border border-border text-xs space-y-1">
                <div className="font-mono uppercase tracking-wider text-muted">Campus Hours</div>
                <div className="font-semibold text-ink">Mon – Sat · 08:00 AM – 02:00 PM</div>
                <div className="text-muted">{school.address.landmark}</div>
              </div>
              <a
                href={school.contact.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 py-3 bg-primary text-white text-sm font-semibold border border-ink"
              >
                <Phone className="w-4 h-4" />
                Call {school.contact.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
