import React from 'react';

export const BrandLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <img
    src="/assets/aistudio/quotex-white-logo-transparent_3de1cf84.png"
    alt="Quotex Pro Logo"
    referrerPolicy="no-referrer"
    className={`object-contain select-none ${className}`}
  />
);

export const GoogleLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#EA4335"
      d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.31 0 3.26 2.69 1.28 6.61l3.66 2.84C5.8 6.86 8.65 5 12 5z"
    />
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.52-1.14 2.81-2.4 3.67l3.73 2.9c2.18-2.01 3.69-4.97 3.69-8.81z"
    />
    <path
      fill="#FBBC05"
      d="M4.94 14.55c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09L1.28 7.53C.47 9.14 0 10.96 0 12.46s.47 3.32 1.28 4.93l3.66-2.84z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.73-2.9c-1.08.72-2.45 1.16-4.2 1.16-3.35 0-6.2-1.86-7.06-4.45l-3.66 2.84C3.26 21.31 7.31 24 12 24z"
    />
  </svg>
);

const FlagCircle: React.FC<{ code: string }> = ({ code }) => {
  switch (code) {
    case 'CA':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 rounded-full shrink-0 border border-white/10">
          <rect width="24" height="24" fill="#FFFFFF" />
          <rect width="6.5" height="24" x="0" fill="#D80621" />
          <rect width="6.5" height="24" x="17.5" fill="#D80621" />
          <path d="M12 6.5l1.1 2.4 2.1-.6-.8 2.1 1.7 1.1-1.7.8.3 1.5-2.2-.3v2.5h-1v-2.5l-2.2.3.3-1.5-1.7-.8 1.7-1.1-.8-2.1 2.1.6z" fill="#D80621" />
        </svg>
      );
    case 'CH':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 rounded-full shrink-0 border border-white/10">
          <rect width="24" height="24" fill="#D52B1E" />
          <rect x="10" y="5.5" width="4" height="13" fill="#FFFFFF" />
          <rect x="5.5" y="10" width="13" height="4" fill="#FFFFFF" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 rounded-full shrink-0 border border-white/10">
          <rect width="24" height="24" fill="#B22234" />
          <rect y="3" width="24" height="2" fill="#FFFFFF" />
          <rect y="7" width="24" height="2" fill="#FFFFFF" />
          <rect y="11" width="24" height="2" fill="#FFFFFF" />
          <rect y="15" width="24" height="2" fill="#FFFFFF" />
          <rect y="19" width="24" height="2" fill="#FFFFFF" />
          <rect width="12" height="12" fill="#3C3B6E" />
        </svg>
      );
    case 'EU':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 rounded-full shrink-0 border border-white/10">
          <rect width="24" height="24" fill="#003399" />
          <circle cx="12" cy="12" r="6" fill="none" stroke="#FFCC00" strokeWidth="1.5" strokeDasharray="1.5 2.4" />
        </svg>
      );
    case 'BD':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 rounded-full shrink-0 border border-white/10">
          <rect width="24" height="24" fill="#006A4E" />
          <circle cx="10.8" cy="12" r="5.2" fill="#F42A41" />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 rounded-full shrink-0 border border-white/10">
          <rect width="24" height="24" fill="#012169" />
          <path d="M0 0L24 24M24 0L0 24" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" strokeWidth="2" />
          <path d="M12 0V24M0 12H24" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M12 0V24M0 12H24" stroke="#C8102E" strokeWidth="3.2" />
        </svg>
      );
    case 'JP':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 rounded-full shrink-0 border border-white/10">
          <rect width="24" height="24" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="5.5" fill="#BC002D" />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 rounded-full shrink-0 border border-white/10">
          <rect width="24" height="24" fill="#00008B" />
          <circle cx="17" cy="15" r="1.5" fill="#FFFFFF" />
          <circle cx="15" cy="9" r="1" fill="#FFFFFF" />
          <circle cx="19" cy="10" r="1" fill="#FFFFFF" />
          <rect width="11" height="10" fill="#012169" />
          <path d="M5.5 0V10M0 5H11" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M5.5 0V10M0 5H11" stroke="#C8102E" strokeWidth="1" />
        </svg>
      );
    case 'BTC':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 rounded-full shrink-0 border border-white/10">
          <rect width="24" height="24" fill="#F7931A" />
          <text x="12" y="16.5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">₿</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 rounded-full shrink-0 border border-white/10">
          <rect width="24" height="24" fill="#EAB308" />
          <text x="12" y="15.5" textAnchor="middle" fill="#1B1F2D" fontSize="9" fontWeight="800">Au</text>
        </svg>
      );
  }
};

export const PairFlags: React.FC<{ base: string; quote: string }> = ({ base, quote }) => (
  <div className="flex items-center -space-x-2 shrink-0">
    <FlagCircle code={base} />
    <FlagCircle code={quote} />
  </div>
);

export const NavChartIcon: React.FC<{ active?: boolean }> = ({ active }) => (
  <svg viewBox="0 0 24 24" className={`w-6 h-6 ${active ? 'text-white' : 'text-[#6D768E]'}`} fill="currentColor">
    <path d="M4 5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H4zm16 11H4V8h16v8zM6.5 14.5l3.2-3.6 2.5 2.4 3.8-4.3 2.5 3.5V15H6.5v-.5z" />
  </svg>
);

export const NavHelpIcon: React.FC<{ active?: boolean }> = ({ active }) => (
  <svg viewBox="0 0 24 24" className={`w-6 h-6 ${active ? 'text-white' : 'text-[#6D768E]'}`} fill="currentColor">
    <path d="M12 3C6.9 3 3 6.5 3 11c0 2.3 1 4.4 2.7 5.8L4.5 21l4.4-1.8c1 .3 2 .4 3.1.4 5.1 0 9-3.5 9-8s-3.9-8.6-9-8.6zm.8 12.2h-1.6v-1.6h1.6v1.6zm1.5-4.7c-.7.5-1.1.9-1.1 1.7v.3h-1.5v-.4c0-1.2.6-1.9 1.5-2.6.6-.5 1-.8 1-1.4 0-.8-.7-1.3-1.6-1.3-.9 0-1.6.5-1.8 1.3l-1.4-.4c.4-1.4 1.6-2.3 3.2-2.3 1.8 0 3.2 1.1 3.2 2.7 0 1.1-.6 1.8-1.5 2.4z" />
  </svg>
);

export const NavProfileIcon: React.FC<{ active?: boolean }> = ({ active }) => (
  <svg viewBox="0 0 24 24" className={`w-6 h-6 ${active ? 'text-white' : 'text-[#6D768E]'}`} fill="currentColor">
    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v1.8h19.2v-1.8c0-3.2-6.4-4.8-9.6-4.8z" />
  </svg>
);

export const NavTrophyIcon: React.FC<{ active?: boolean }> = ({ active }) => (
  <svg viewBox="0 0 24 24" className={`w-6 h-6 ${active ? 'text-white' : 'text-[#6D768E]'}`} fill="currentColor">
    <path d="M19 4h-2V3H7v1H5C3.9 4 3 4.9 3 6v2c0 2.2 1.6 4 3.8 4.4.8 1.5 2.2 2.6 3.9 2.9V18H7.5v2h9v-2H13.3v-2.7c1.7-.3 3.1-1.4 3.9-2.9C19.4 12 21 10.2 21 8V6c0-1.1-.9-2-2-2zM5 8V6h2v4.3C5.8 9.9 5 9 5 8zm14 0c0 1-.8 1.9-2 2.3V6h2v2z" />
  </svg>
);

export const NavMoreDotsIcon: React.FC<{ active?: boolean }> = ({ active }) => (
  <svg viewBox="0 0 24 24" className={`w-6 h-6 ${active ? 'text-white' : 'text-[#6D768E]'}`} fill="currentColor">
    <path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 3v-3H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm4 8a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8zm4 0a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8zm4 0a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z" />
  </svg>
);

export const HelpGridIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 text-[#2188F6]" fill="currentColor">
    <rect x="4" y="4" width="12" height="12" rx="3.5" />
    <rect x="20" y="4" width="12" height="12" rx="3.5" />
    <rect x="4" y="20" width="12" height="12" rx="3.5" />
    <rect x="20" y="20" width="12" height="12" rx="3.5" />
  </svg>
);

export const HelpGradCapIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-9 h-9 text-[#2188F6]" fill="currentColor">
    <path d="M18 6L3 13.5 18 21l12.3-6.15V23h2.7V13.5L18 6z" />
    <path d="M8.5 18.2v6.3c0 2.8 4.25 5 9.5 5s9.5-2.2 9.5-5v-6.3L18 23l-9.5-4.8z" />
  </svg>
);

export const SupportQuestionBubbleIcon: React.FC = () => (
  <div className="relative w-11 h-11 flex items-center justify-center">
    <div className="absolute right-0.5 bottom-0.5 w-7 h-6 rounded-full bg-[#32384C] opacity-70" />
    <div className="relative w-8 h-8 rounded-full bg-[#D1223F] flex items-center justify-center shadow-sm">
      <span className="text-white font-bold text-base leading-none">?</span>
      <span className="absolute -bottom-1 left-1 w-2.5 h-2.5 bg-[#D1223F] rotate-45 rounded-[1px]" />
    </div>
  </div>
);

export const MarketCoinsIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <ellipse cx="14.5" cy="5.5" rx="5.5" ry="2.2" />
    <path d="M9 7.5v2.2c0 1.2 2.5 2.2 5.5 2.2s5.5-1 5.5-2.2V7.5c-1.2.9-3.3 1.4-5.5 1.4S10.2 8.4 9 7.5z" />
    <path d="M13 12.2v1.8c.5.1 1 .1 1.5.1 3 0 5.5-1 5.5-2.2v-2c-1.2.9-3.3 1.4-5.5 1.4-.5 0-1 0-1.5-.1z" />
    <circle cx="8.5" cy="15.5" r="5" />
    <text x="8.5" y="17.8" textAnchor="middle" fill="#282D3D" fontSize="6.8" fontWeight="800">
      $
    </text>
  </svg>
);

export const AnalyticsDonutIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="butt">
    <path d="M12 4.5a7.5 7.5 0 0 1 6.9 4.5" />
    <path d="M19.2 12a7.5 7.5 0 0 1-5.8 7.3" />
    <path d="M10.4 19.3A7.5 7.5 0 0 1 4.5 12c0-3.2 2-6 4.9-7" />
  </svg>
);

export const SignalsRadarIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
    <path d="M8.5 15.5a5 5 0 1 1 7 0" />
    <path d="M5.7 18.3a9 9 0 1 1 12.6 0" />
  </svg>
);

export const AndroidIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M17.6 9.5l1.4-2.4c.1-.2 0-.5-.2-.6-.2-.1-.5 0-.6.2l-1.4 2.5C15.4 8.5 13.8 8.1 12 8.1s-3.4.4-4.8 1.1L5.8 6.7c-.1-.2-.4-.3-.6-.2-.2.1-.3.4-.2.6l1.4 2.4C4.3 10.7 3 12.9 3 15.5h18c0-2.6-1.3-4.8-3.4-6zM8.5 13.2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8zm7 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" />
  </svg>
);

export const JoinUsChatIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
    <path d="M8 10h8M8 13.5h5" />
  </svg>
);

