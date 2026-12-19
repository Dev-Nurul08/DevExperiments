import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import type { SchoolProfile } from '../types/school';

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'about', label: 'Philosophy' },
  { id: 'programs', label: 'Programs' },
  { id: 'highlights', label: 'Campus' },
  { id: 'location', label: 'Location' },
  { id: 'enquiry', label: 'Enquire' },
];

interface NavbarProps {
  profile: SchoolProfile;
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function Navbar({ profile, activeSection, onNavigate }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleNavClick = (id: string) => {
    setDrawerOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-canvas border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('overview');
          }}
          className="flex items-center gap-2.5 min-w-0 lg:shrink-0 group"
        >
          <div className="w-11 h-11 bg-canvas border border-border flex items-center justify-center p-0.5 shrink-0">
            <img
              src={profile.logoUrl}
              alt={`${profile.emblemTitle} official emblem`}
              className="w-full h-full object-contain logo-multiply"
            />
          </div>
          <div className="min-w-0">
            <div className="font-editorial font-bold text-base sm:text-lg text-ink leading-tight truncate lg:whitespace-nowrap group-hover:text-brand transition-colors">
              {profile.shortName}
            </div>
            <div className="font-technical text-[11px] text-ink-muted tracking-wide uppercase truncate lg:whitespace-nowrap">
              {profile.locality} · {profile.pincode}
            </div>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-2.5 py-2 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  isActive
                    ? 'border-brand text-brand-deep font-semibold'
                    : 'border-transparent text-ink-muted hover:text-ink hover:border-border-strong'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={`tel:${profile.mobileRaw}`}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 border border-border-strong bg-surface text-ink text-xs font-technical font-semibold hover:bg-card transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
            <span>{profile.mobileDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => handleNavClick('enquiry')}
            className="hidden md:inline-flex items-center px-4 py-2 bg-brand text-canvas text-sm font-semibold border border-brand-deep hover:bg-brand-deep transition-colors"
          >
            Admissions
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-border-strong bg-card text-ink hover:bg-surface transition-colors"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-border bg-card px-4 py-4 space-y-1"
        >
          <div className="px-2 pb-2 mb-2 border-b border-border flex items-center justify-between text-xs font-technical text-ink-muted">
            <span>{profile.categoryLabel}</span>
            <span>PIN {profile.pincode}</span>
          </div>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`block px-3 py-2.5 text-sm font-medium border-l-4 transition-colors ${
                  isActive
                    ? 'border-brand bg-surface text-brand-deep font-semibold'
                    : 'border-transparent text-ink hover:bg-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 mt-2 border-t border-border grid grid-cols-2 gap-2">
            <a
              href={`tel:${profile.mobileRaw}`}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 border border-border-strong bg-surface text-ink text-xs font-technical font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-brand" />
              Call Campus
            </a>
            <button
              type="button"
              onClick={() => handleNavClick('enquiry')}
              className="py-2.5 px-3 bg-brand text-canvas text-xs font-semibold border border-brand-deep"
            >
              Enquire Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
