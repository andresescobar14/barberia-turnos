import type { CSSProperties } from 'react';

const paths = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M6 6h12v12',
  spark: 'm12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z',
  clock: 'M12 8v4l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  check: 'm5 12 4 4L19 6',
  close: 'm6 6 12 12M6 18 18 6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  send: 'm21 3-7 18-4-7-7-4 18-7ZM10 14 21 3',
  plus: 'M12 5v14M5 12h14',
  scissors: 'm8 8 12 12M8 16 20 4M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm0 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  calendar: 'M8 3v4m8-4v4M4 10h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Zm3 9h2m4 0h2m-8 3h2',
  north: 'm12 3 8 18-8-5-8 5 8-18Zm0 0v13',
  expand: 'M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7',
  compass: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm3.8 6.2-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z',
  chevronLeft: 'm15 18-6-6 6-6',
  chevronRight: 'm9 18 6-6-6-6',
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  size = 20,
  style,
  className,
}: {
  name: IconName;
  size?: number;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
      className={className}
    >
      <path d={paths[name]} />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  const iconSize = compact ? 22 : 28;
  return (
    <span className={`brand${compact ? ' brand-compact' : ''}`}>
      <span className="brand-mark" aria-hidden="true">
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 3L27 16L16 29L5 16L16 3Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeOpacity="0.45"
          />
          <path
            d="M16 5.5L21.5 22.5L16 18.2L10.5 22.5L16 5.5Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path d="M16 5.5V18.2" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="16" cy="18.2" r="1.4" fill="currentColor" />
        </svg>
      </span>
      <span className="brand-type">
        <span className="brand-wordmark">NÓRDEN</span>
        <span className="brand-sub">
          <span className="brand-sub-rule" aria-hidden="true" />
          BARBER STUDIO
        </span>
      </span>
    </span>
  );
}
