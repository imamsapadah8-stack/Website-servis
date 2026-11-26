import type { ApplianceIconKey } from '../data/services';

interface ApplianceIconProps {
  icon: ApplianceIconKey;
  className?: string;
}

export function ApplianceIcon({ icon, className = 'w-6 h-6' }: ApplianceIconProps) {
  switch (icon) {
    case 'ac':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2" y="4" width="20" height="9" rx="2" />
          <path d="M6 10h12" />
          <path d="M7 17c0 1.5-1 2.5-1 3.5" />
          <path d="M12 17c0 1.5-1 2.5-1 3.5" />
          <path d="M17 17c0 1.5-1 2.5-1 3.5" />
        </svg>
      );
    case 'kulkas':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="5" y="2" width="14" height="20" rx="2" />
          <path d="M5 10h14" />
          <path d="M9 6v1.5" />
          <path d="M9 13.5V17" />
        </svg>
      );
    case 'mesin-cuci':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="3" y="2" width="18" height="20" rx="2" />
          <path d="M3 7h18" />
          <circle cx="12" cy="14" r="4.5" />
          <path d="M7 4.5h1" />
          <path d="M10.5 4.5h1" />
        </svg>
      );
    case 'tv':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="2" y="4" width="20" height="13" rx="2" />
          <path d="M8 21h8" />
          <path d="M12 17v4" />
        </svg>
      );
    case 'kipas':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <circle cx="12" cy="10" r="6.5" />
          <circle cx="12" cy="10" r="1.5" />
          <path d="M12 3.5v5" />
          <path d="M17.6 13.2l-4.3-2.5" />
          <path d="M6.4 13.2l4.3-2.5" />
          <path d="M12 16.5V21" />
          <path d="M8.5 21h7" />
        </svg>
      );
    case 'dispenser':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M8 3h8l1 5H7l1-5z" />
          <rect x="6" y="8" width="12" height="13" rx="1.5" />
          <path d="M9.5 13h5" />
          <path d="M10 16v1.5" />
          <path d="M14 16v1.5" />
        </svg>
      );
    case 'magic-com':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M5 10a7 7 0 0 1 14 0" />
          <rect x="4" y="10" width="16" height="9" rx="2" />
          <path d="M10 3h4" />
          <path d="M9 19v2" />
          <path d="M15 19v2" />
          <circle cx="12" cy="14.5" r="1.2" />
        </svg>
      );
    case 'setrika':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 17h16l-1.5-5.5A4 4 0 0 0 14.6 8.5H7.5" />
          <path d="M7.5 8.5L6 6h8" />
          <path d="M4 17l1-3.5h12" />
        </svg>
      );
    case 'water-heater':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect x="6" y="3" width="12" height="15" rx="3" />
          <path d="M10 10.5c0-1.4 2-3.5 2-3.5s2 2.1 2 3.5a2 2 0 0 1-4 0z" />
          <path d="M9.5 18v3" />
          <path d="M14.5 18v3" />
        </svg>
      );
  }
}
