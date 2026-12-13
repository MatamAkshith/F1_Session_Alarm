export function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="w-1.5 h-5 bg-primary-container rounded-sm"
              aria-hidden="true"
            />
            <span className="font-headline text-headline-sm uppercase tracking-wider text-on-surface">
              F1 SESSION ALARM
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">
            Companion calendar and product showcase for the F1 Session Alarm
            desk device.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-gutter-lg"
        >
          <a
            href="#home"
            className="font-mono text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            Home
          </a>
          <a
            href="#calendar"
            className="font-mono text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            Calendar
          </a>
          <a
            href="#how-it-works"
            className="font-mono text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            How It Works
          </a>
          <a
            href="#device"
            className="font-mono text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            About
          </a>
        </nav>

        <p className="font-mono text-label-sm text-on-surface-variant">
          © 2026 F1 Session Alarm.
        </p>
      </div>
    </footer>
  );
}
