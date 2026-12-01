import { useInView } from '@/hooks/useReveal';

interface Slice {
  label: string;
  value: number;
  color: string;
}

const SLICES: Slice[] = [
  { label: 'Waste Treatment & Material Recovery Machinery', value: 35, color: '#0B4D3A' },
  { label: 'Plant Infrastructure, Installation & Electrical', value: 20, color: '#7AB929' },
  { label: 'Waste Procurement & Collection Infrastructure', value: 10, color: '#A3C600' },
  { label: 'Power, Water & Utility', value: 10, color: '#B5561F' },
  { label: 'Environmental Compliance, Safety & Quality Testing', value: 10, color: '#0B3A75' },
  { label: 'Skilled Manpower & Training', value: 8, color: '#4f9c76' },
  { label: 'Storage, Transport & Logistics', value: 7, color: '#DCEB8F' },
];

const R = 60;
const C = 2 * Math.PI * R;

function arc(slice: Slice, index: number): { offset: number; dashArray: string } {
  const before = SLICES.slice(0, index).reduce((sum, s) => sum + s.value, 0);
  return {
    dashArray: `${(slice.value / 100) * C} ${C}`,
    offset: -(before / 100) * C,
  };
}

/** Animated donut chart of fund utilization. */
export default function Investment() {
  const { ref, inView: shown } = useInView<HTMLDivElement>(0.3);

  return (
    <section id="investment" className="section-pad bg-white dark:bg-forest-800/40">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <span className="eyebrow">Investment / Fund Utilisation</span>
            <h2 className="heading-2">Where every rupee goes</h2>
            <p className="mt-4 leading-relaxed text-charcoal/70 dark:text-gray-300">
              Capital is allocated with maximum weight on the core treatment and recovery machinery — the heart of the
              waste-to-wealth operation — while ring-fencing funds for compliance, safety and people.
            </p>

            <ul className="mt-8 flex flex-col gap-3.5">
              {SLICES.map((slice) => (
                <li key={slice.label} className="flex items-center gap-3 text-sm">
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-sm"
                    style={{ backgroundColor: slice.color }}
                    aria-hidden="true"
                  />
                  <span className="flex-1 text-charcoal/80 dark:text-gray-200">{slice.label}</span>
                  <span className="font-bold text-forest-600 dark:text-leaf-light">{slice.value}%</span>
                </li>
              ))}
            </ul>
          </div>

          <div ref={ref} className="reveal mx-auto flex max-w-md items-center justify-center">
            <div className="relative">
              <svg width="300" height="300" viewBox="0 0 200 200" role="img" aria-label="Donut chart of fund allocation">
                <circle cx="100" cy="100" r={R} fill="none" className="stroke-forest-600/10 dark:stroke-white/10" strokeWidth="26" />
                {SLICES.map((slice, i) => {
                  const { dashArray, offset } = arc(slice, i);
                  return (
                    <circle
                      key={slice.label}
                      cx="100"
                      cy="100"
                      r={R}
                      fill="none"
                      stroke={slice.color}
                      strokeWidth="26"
                      strokeDasharray={dashArray}
                      strokeDashoffset={offset}
                      transform="rotate(-90 100 100)"
                      style={{
                        strokeDashoffset: shown ? offset : C,
                        transition: `stroke-dashoffset 1.2s ease-out ${i * 150}ms`,
                        opacity: shown ? 1 : 0,
                      }}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display text-4xl font-bold text-forest-600 dark:text-leaf-light">100%</span>
                <span className="text-xs font-semibold uppercase tracking-widest text-charcoal/50 dark:text-gray-400">
                  Utilisation
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
