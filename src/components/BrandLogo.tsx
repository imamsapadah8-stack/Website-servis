interface BrandLogoProps {
  className?: string;
  tone?: 'dark' | 'light';
}

// GANTI: Ganti komponen SVG ini apabila Anda sudah memiliki file logo Kawula sendiri (PNG/SVG).
export function BrandLogo({ className = '', tone = 'dark' }: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-white' : 'text-slate-900';
  const markBg = tone === 'light' ? '#F97316' : '#0F5E63';
  const markAccent = tone === 'light' ? '#FFFFFF' : '#F97316';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Rumah / Atap hangat sebagai simbol kedekatan keluarga */}
        <rect width="36" height="36" rx="9" fill={markBg} />
        <path
          d="M8.5 17.2L18 9.5L27.5 17.2"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Simbol listrik / steker sederhana di dalam rumah */}
        <path
          d="M18 14.5V25.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M14 20.5C14 22.9853 15.7909 25 18 25C20.2091 25 22 22.9853 22 20.5"
          stroke={markAccent}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span className={`font-display text-xl font-bold tracking-tight ${textColor}`}>
        Kawula
      </span>
    </span>
  );
}
