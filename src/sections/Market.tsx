import { TrendingUp, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import AnimatedCounter from '@/components/AnimatedCounter';
import { useInView } from '@/hooks/useReveal';

const DRIVERS = [
  'Rapid urbanisation and growing industrial waste volumes',
  'Rising demand for organised, compliant waste processing',
  'Government initiatives supporting waste-to-energy projects',
  'Solid Waste Management Rules 2026 driving formal treatment',
  'Circular economy adoption across industry and agriculture',
];

/** Simple animated bar chart: 3 bars per market. */
function MarketChart({
  title,
  bars,
  max,
  unit,
  cagr,
}: {
  title: string;
  bars: { label: string; value: number }[];
  max: number;
  unit: string;
  cagr: string;
}) {
  const { ref, inView: grown } = useInView<HTMLDivElement>(0.3);

  return (
    <div ref={ref} className="reveal card p-7">
      <div className="flex items-start justify-between gap-3">
        <h3 className="heading-3 text-lg">{title}</h3>
        <span className="inline-flex items-center gap-1 rounded-full bg-leaf/[0.12] px-3 py-1 text-xs font-bold text-leaf-dark dark:text-leaf-light">
          <TrendingUp size={13} aria-hidden="true" /> CAGR {cagr}
        </span>
      </div>

      <div className="mt-6 flex h-48 items-end gap-6" role="img" aria-label={`${title} growth chart`}>
        {bars.map((bar, i) => (
          <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-xs font-bold text-forest-600 dark:text-leaf-light">
              {unit}
              {bar.value.toLocaleString('en-US')}
            </span>
            <div className="flex h-32 w-full items-end">
              <div
                className="w-full rounded-t-xl bg-gradient-to-t from-forest-600 to-leaf transition-[height] duration-[1200ms] ease-out"
                style={{
                  height: grown ? `${(bar.value / max) * 100}%` : '4%',
                  transitionDelay: `${i * 150}ms`,
                }}
              />
            </div>
            <span className="text-[11px] font-medium text-charcoal/60 dark:text-gray-400">{bar.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Market() {
  return (
    <section id="market" className="section-pad bg-white dark:bg-forest-800/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Market Opportunity"
          title="A multi-trillion-dollar shift toward organised waste management"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <MarketChart
            title="Global solid waste management market"
            unit="$"
            cagr="6.13%"
            max={1.93}
            bars={[
              { label: '2025', value: 1.35 },
              { label: '2026', value: 1.44 },
              { label: '2031', value: 1.93 },
            ]}
          />
          <MarketChart
            title="India waste management market"
            unit="$"
            cagr="5.80%"
            max={18.94}
            bars={[
              { label: '2025', value: 13.58 },
              { label: '2026', value: 14.29 },
              { label: '2031', value: 18.94 },
            ]}
          />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="reveal card flex flex-col justify-between p-7">
            <div>
              <span className="eyebrow">Global market</span>
              <p className="font-display text-3xl font-bold text-forest-600 dark:text-leaf-light">
                <AnimatedCounter target={1.93} prefix="$" decimals={2} suffix="T" duration={1800} />
              </p>
              <p className="mt-1 text-sm text-charcoal/60 dark:text-gray-400">
                projected by 2031, up from $1.35T in 2025
              </p>
            </div>
            <div className="mt-6">
              <span className="eyebrow">India market</span>
              <p className="font-display text-3xl font-bold text-copper-500">
                <AnimatedCounter target={18.94} prefix="$" decimals={2} suffix="B" duration={1800} />
              </p>
              <p className="mt-1 text-sm text-charcoal/60 dark:text-gray-400">
                projected by 2031, up from $13.58B in 2025
              </p>
            </div>
          </div>

          <div className="reveal card p-7">
            <h3 className="heading-3 flex items-center gap-2 text-lg">
              <ArrowUpRight size={20} className="text-leaf-dark" aria-hidden="true" /> Growth drivers
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {DRIVERS.map((driver) => (
                <li key={driver} className="flex items-start gap-3 text-sm text-charcoal/75 dark:text-gray-300">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
                  {driver}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="reveal mt-8 text-center text-xs italic text-charcoal/50 dark:text-gray-400">
          Source: market estimates as per company pitch deck.
        </p>
      </div>
    </section>
  );
}
