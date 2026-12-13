import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#home', label: 'Home', active: true },
  { href: '#calendar', label: 'Calendar', active: false },
  { href: '#how-it-works', label: 'How It Works', active: false },
  { href: '#device', label: 'About', active: false },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
        <a
          href="#home"
          className="flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <span
            className="w-1.5 h-6 bg-primary-container rounded-sm"
            aria-hidden="true"
          />
          <span className="font-headline text-headline-sm uppercase tracking-wider text-on-surface whitespace-nowrap">
            F1 SESSION ALARM
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-mono text-label-lg uppercase transition-colors duration-state-change whitespace-nowrap ${
                link.active
                  ? 'text-on-surface hover:text-accent-text'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a
            href="#calendar"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm bg-primary hover:bg-primary-container text-on-primary px-gutter-lg py-2.5 rounded transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <span className="font-mono text-label-lg uppercase whitespace-nowrap">
              Explore Calendar
            </span>
          </a>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded border border-outline-variant bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors duration-state-change"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline-variant bg-surface-container-low px-gutter-md py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono text-label-lg uppercase py-2 text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#calendar"
            onClick={() => setMobileMenuOpen(false)}
            className="sm:hidden mt-gutter-xs inline-flex items-center justify-center bg-primary hover:bg-primary-container text-on-primary px-gutter-lg py-2.5 rounded font-mono text-label-lg uppercase transition-colors duration-state-change"
          >
            Explore Calendar
          </a>
        </nav>
      )}
    </header>
  );
}
