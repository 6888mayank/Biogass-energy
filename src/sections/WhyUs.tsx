import { RefreshCcw, Network, MapPin, Globe2, Check, Minus } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const USPS = [
  {
    icon: RefreshCcw,
    title: 'Waste-to-Resource Transformation',
    text: 'We do not just collect and dump — incoming waste is converted into CBG, fertilizer and recovered materials.',
  },
  {
    icon: Network,
    title: 'Integrated Waste Management Approach',
    text: 'Sourcing, logistics, treatment, recovery and disposal are managed as one coordinated system.',
  },
  {
    icon: MapPin,
    title: 'Regional Market Accessibility',
    text: 'Based in Jaunpur, we serve eastern Uttar Pradesh generators who are far from metro-scale facilities.',
  },
  {
    icon: Globe2,
    title: 'Circular Economy & Environmental Responsibility',
    text: 'Every output is designed to re-enter the economy, reducing landfill burden and virgin resource use.',
  },
];

type Level = 'yes' | 'partial' | 'limited' | 'no';

const COMPARISON: { feature: string; levels: [Level, Level, Level, Level] }[] = [
  { feature: 'Waste collection & transport', levels: ['yes', 'yes', 'partial', 'yes'] },
  { feature: 'Compliant treatment & disposal', levels: ['no', 'limited', 'yes', 'yes'] },
  { feature: 'Energy recovery (Biogas / CBG)', levels: ['no', 'no', 'limited', 'yes'] },
  { feature: 'Organic fertilizer production', levels: ['no', 'no', 'limited', 'yes'] },
  { feature: 'Material recovery & recycling', levels: ['limited', 'yes', 'yes', 'yes'] },
  { feature: 'Documentation & regulatory support', levels: ['no', 'limited', 'partial', 'yes'] },
];

const COLUMNS = ['Traditional Collectors', 'Scrap Traders', 'Organized Processors', 'Ecoflame Biopower'];

function LevelMark({ level }: { level: Level }) {
  if (level === 'yes')
    return (
      <span className="inline-flex items-center gap-1 text-leaf-dark dark:text-leaf-light">
        <Check size={17} aria-hidden="true" />
        <span className="sr-only">Yes</span>
      </span>
    );
  if (level === 'partial')
    return (
      <span className="inline-flex items-center gap-1 text-copper-500">
        <Minus size={16} aria-hidden="true" />
        <span className="sr-only">Partial</span>
        <span className="hidden text-[11px] font-semibold sm:inline">Partial</span>
      </span>
    );
  if (level === 'limited')
    return (
      <span className="text-[11px] font-semibold text-navy-accent dark:text-sky-300">Limited</span>
    );
  return (
    <span className="text-charcoal/30 dark:text-gray-500" aria-label="Not offered">
      —
    </span>
  );
}

export default function WhyUs() {
  return (
    <section id="why-us" className="section-pad bg-gradient-to-b from-offwhite to-white dark:from-forest-900 dark:to-forest-800/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why Ecoflame"
          title="What sets an organized processor apart"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {USPS.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              className="reveal card card-hover p-7"
              style={{ ['--reveal-delay' as string]: `${i * 80}ms` }}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-forest-600 to-forest-800 text-leaf-light shadow-soft">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="heading-3 mt-5 text-base">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/65 dark:text-gray-300">{text}</p>
            </article>
          ))}
        </div>

        {/* Comparison table */}
        <div className="reveal mt-16 overflow-x-auto rounded-3xl shadow-soft">
          <table className="w-full min-w-[720px] border-collapse bg-white text-left dark:bg-forest-800">
            <caption className="sr-only">
              Comparison of traditional collectors, scrap traders, organized processors and Ecoflame Biopower
            </caption>
            <thead>
              <tr>
                <th scope="col" className="rounded-tl-3xl px-6 py-5 text-xs font-bold uppercase tracking-widest text-charcoal/50 dark:text-gray-400">
                  Capability
                </th>
                {COLUMNS.map((col, i) => (
                  <th
                    key={col}
                    scope="col"
                    className={`px-6 py-5 text-center text-xs font-bold uppercase tracking-widest ${
                      i === COLUMNS.length - 1
                        ? 'rounded-tr-3xl bg-forest-600 text-white'
                        : 'text-charcoal/60 dark:text-gray-300'
                    }`}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map(({ feature, levels }, rowIdx) => (
                <tr
                  key={feature}
                  className={`border-t border-charcoal/[0.06] dark:border-white/10 ${
                    rowIdx % 2 === 1 ? 'bg-offwhite/60 dark:bg-white/[0.04]' : ''
                  }`}
                >
                  <th scope="row" className="px-6 py-4 text-sm font-semibold text-charcoal dark:text-gray-100">
                    {feature}
                  </th>
                  {levels.map((level, i) => (
                    <td
                      key={i}
                      className={`px-6 py-4 text-center ${
                        i === levels.length - 1 ? 'bg-forest-600/[0.08] dark:bg-leaf/10' : ''
                      }`}
                    >
                      <LevelMark level={level} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
