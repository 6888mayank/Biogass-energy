interface CurvedDividerProps {
  /** Render the divider flipped (for bottoms of colored sections). */
  flip?: boolean;
  className?: string;
  fill?: string;
}

/** Organic leaf/wave SVG divider between sections. */
export default function CurvedDivider({ flip = false, className = '', fill }: CurvedDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none -mb-px w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="block h-[54px] w-full md:h-[80px]"
        style={fill ? { fill } : undefined}
      >
        <path
          d="M0,48 C240,96 480,0 720,32 C960,64 1200,88 1440,40 L1440,90 L0,90 Z"
          fill="currentColor"
          style={fill ? { fill } : undefined}
        />
      </svg>
    </div>
  );
}
