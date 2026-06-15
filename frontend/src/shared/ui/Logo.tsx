import clsx from 'clsx';

interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  animate?: boolean;
  className?: string;
}

/* Icon sizes — compact so the text dominates */
const sizeMap = {
  xs: 'h-5 w-5',
  sm: 'h-6 w-6',
  md: 'h-7 w-7',
  lg: 'h-10 w-10',
  xl: 'h-14 w-14',
};

/**
 * WIDESTATE OS brand mark — a minimal monochrome ink tile carrying a
 * white "W" rooftop motif that reads as both the WIDESTATE initial and
 * an estate skyline. Classic, hueless, white-dominant identity by
 * Kalman Labs.
 *
 * `animate` triggers a restrained entrance:
 *   1. Tile scales in
 *   2. The W mark draws / fades in
 */
export function Logo({ size = 'md', animate = false, className }: LogoProps) {
  const gradientId = `ws-lg-${size}-${animate ? 'a' : 's'}`;

  const tileStyle = animate
    ? { animation: `oeBgScale 450ms cubic-bezier(0.34,1.56,0.64,1) both` }
    : undefined;

  const markStyle = animate
    ? { animation: `fadeIn 460ms ease 220ms both` }
    : undefined;

  return (
    <div
      className={clsx(sizeMap[size], 'relative shrink-0', className)}
      style={animate ? { animation: 'oeLogoFloat 3s ease-in-out 1.2s infinite, oeLogoGlow 3s ease-in-out 1.2s infinite' } : undefined}
    >
      <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2b2b30" />
            <stop offset="100%" stopColor="#0a0a0c" />
          </linearGradient>
        </defs>

        {/* Ink tile */}
        <rect x="32" y="32" width="448" height="448" rx="116" fill={`url(#${gradientId})`} style={tileStyle} />

        {/* W rooftop mark + estate baseline */}
        <g style={markStyle}>
          <polyline
            points="146,176 210,338 256,250 302,338 366,176"
            fill="none"
            stroke="#fff"
            strokeWidth="40"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="170"
            y1="372"
            x2="342"
            y2="372"
            stroke="#fff"
            strokeWidth="24"
            strokeLinecap="round"
            opacity=".45"
          />
        </g>
      </svg>
    </div>
  );
}

/* ── LogoWithText ──────────────────────────────────────────────────────── */

interface LogoWithTextProps extends LogoProps {
  /** Show the "OS" suffix after the WIDESTATE wordmark. */
  showVersion?: boolean;
  /** Render the "by Kalman Labs" attribution line beneath the wordmark. */
  subtitle?: boolean;
}

/* Text sizes — larger than icon to make the name prominent */
const textSizeMap = {
  xs: 'text-[15px] leading-none',
  sm: 'text-[16px] leading-none',
  md: 'text-[17px] leading-none',
  lg: 'text-xl leading-none',
  xl: 'text-2xl leading-none',
};

const gapSizeMap = {
  xs: 'gap-1.5',
  sm: 'gap-2',
  md: 'gap-2',
  lg: 'gap-2.5',
  xl: 'gap-3',
};

/**
 * Logo + brand name for WIDESTATE OS by Kalman Labs.
 * - Font: Plus Jakarta Sans 800
 * - Wordmark: "WIDESTATE" (bold) + "OS" (muted)
 * - Letter-spacing: -0.02em
 */
export function LogoWithText({ size = 'md', animate, showVersion = true, subtitle = false, className }: LogoWithTextProps) {
  return (
    <div className={clsx('flex items-center', gapSizeMap[size], className)}>
      <Logo size={size} animate={animate} />
      <span className="flex flex-col">
        <span
          className={clsx(
            textSizeMap[size],
            'font-extrabold text-content-primary whitespace-nowrap tracking-tight',
          )}
          style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: '-0.01em' }}
        >
          WIDESTATE
          {showVersion && <span className="ml-1 text-content-quaternary font-bold">OS</span>}
        </span>
        {subtitle && (
          <span
            className="mt-1 text-[10px] font-medium uppercase leading-none text-content-tertiary"
            style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: '0.14em' }}
          >
            by Kalman Labs
          </span>
        )}
      </span>
    </div>
  );
}
