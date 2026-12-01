import { useId } from 'react';

interface LogoProps {
  className?: string;
  compact?: boolean;
  /** Use light colors on dark backgrounds (e.g., transparent navbar over hero, footer). */
  inverted?: boolean;
}

/**
 * Official Ecoflame Biopower brand mark: dark-green veined leaf,
 * earth-copper 'e' ribbon, and fresh leaf-green crescent.
 */
export default function Logo({ className = '', compact = false, inverted = false }: LogoProps) {
  const maskId = useId();
  const leafColor = inverted ? '#7AB929' : '#0B4D3A';
  const crescentColor = inverted ? '#DCEB8F' : '#7AB929';
  const copperColor = inverted ? '#E98F55' : '#B5561F';

  return (
    <a href="#home" className={`flex items-center gap-3 ${className}`} aria-label="Ecoflame Biopower home">
      <svg width="42" height="42" viewBox="0 0 100 100" fill="none" aria-hidden="true" className="shrink-0">
        <defs>
          <mask id={maskId}>
            <rect width="100" height="100" fill="white" />
            <path
              d="M24 76 C24 53, 33 35, 48 20 C36 37, 28 55, 25 76 Z"
              fill="black"
            />
          </mask>
        </defs>

        {/* Left dark-green leaf with transparent central vein */}
        <path
          d="M24 79 C10 52, 20 23, 56 6 C57 18, 46 32, 31 51 C27 57, 25 68, 24 79 Z"
          fill={leafColor}
          mask={`url(#${maskId})`}
        />

        {/* Right earth-copper stylized 'e' curve */}
        <path
          d="M52 26 C68 23, 82 29, 80 44 C79 53, 70 60, 58 66 L38 75 L34 68 L54 58 C64 52, 69 47, 69 41 C69 34, 59 32, 47 35 Z"
          fill={copperColor}
        />

        {/* Bottom leaf-green crescent */}
        <path
          d="M27 56 C24 79, 39 94, 57 93 C74 92, 85 78, 85 59 C79 73, 68 81, 55 81 C40 81, 30 71, 27 56 Z"
          fill={crescentColor}
        />
      </svg>

      {!compact && (
        <span className="leading-none">
          <span
            className={`block font-body text-lg font-extrabold tracking-[0.06em] transition-colors ${
              inverted ? 'text-white' : 'text-forest-600 dark:text-forest-100'
            }`}
          >
            ECOFLAME
          </span>
          <span
            className={`mt-1 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors ${
              inverted ? 'text-leaf-light' : 'text-leaf-dark dark:text-leaf'
            }`}
          >
            <span className="h-px w-2.5 bg-current opacity-70" aria-hidden="true" />
            Biopower Pvt Ltd
            <span className="h-px w-2.5 bg-current opacity-70" aria-hidden="true" />
          </span>
        </span>
      )}
    </a>
  );
}
