import { useState } from 'react';
import { Building, Settings, Layers3, TrendingUp, Sprout } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const PHASES = [
  {
    icon: Building,
    title: 'Infrastructure Establishment',
    text: 'Site development, digester installation and plant construction at our Jaunpur location.',
  },
  {
    icon: Settings,
    title: 'Operational Development',
    text: 'Commissioning, staffing, feedstock contracts and stabilising day-to-day operations.',
  },
  {
    icon: Layers3,
    title: 'Resource Recovery Expansion',
    text: 'Scaling material recovery capacity and adding higher-value output streams.',
  },
  {
    icon: TrendingUp,
    title: 'Market & Distribution Expansion',
    text: 'Growing CBG and fertilizer distribution networks across Uttar Pradesh and beyond.',
  },
  {
    icon: Sprout,
    title: 'Sustainable Business Growth',
    text: 'Long-term growth as a trusted regional waste-to-wealth enterprise.',
  },
];

export default function Roadmap() {
  const [active, setActive] = useState(0);

  return (
    <section id="roadmap" className="section-pad bg-offwhite dark:bg-forest-900">
      <div className="container-x">
        <SectionHeading
          eyebrow="Roadmap"
          title="Five phases from groundwork to growth"
        />

        {/* Desktop: horizontal animated timeline */}
        <div className="relative mt-16 hidden lg:block">
          <div aria-hidden="true" className="absolute left-0 right-0 top-6 h-0.5 bg-forest-600/[0.12] dark:bg-white/10" />
          <div
            aria-hidden="true"
            className="absolute left-0 top-6 h-0.5 bg-gradient-to-r from-leaf to-lime-accent transition-all duration-700"
            style={{ width: `${((active + 1) / PHASES.length) * 100}%` }}
          />
          <ol className="relative grid grid-cols-5 gap-6">
            {PHASES.map(({ icon: Icon, title }, i) => {
              const isActive = active === i;
              const isPast = i <= active;
              return (
                <li key={title} className="reveal" style={{ ['--reveal-delay' as string]: `${i * 90}ms` }}>
                  <button
                    onClick={() => setActive(i)}
                    aria-expanded={isActive}
                    className="group flex w-full flex-col items-center text-center"
                  >
                    <span
                      className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full ring-4 ring-offwhite transition-all duration-300 dark:ring-forest-900 ${
                        isPast ? 'bg-leaf text-white' : 'bg-white text-forest-600 shadow-soft dark:bg-forest-800 dark:text-leaf'
                      } ${isActive ? 'scale-110' : 'group-hover:scale-105'}`}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span
                      className={`mt-4 text-sm font-semibold transition-colors ${
                        isActive ? 'text-forest-600 dark:text-leaf-light' : 'text-charcoal/70 dark:text-gray-300'
                      }`}
                    >
                      {title}
                    </span>
                    <span className="mt-1 text-[11px] font-bold uppercase tracking-widest text-copper-500">
                      Phase {i + 1}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          {active >= 0 && (
            <div className="mx-auto mt-10 max-w-xl rounded-3xl bg-white p-6 text-center shadow-soft dark:bg-forest-800">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-copper-500">Phase {active + 1}</p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/75 dark:text-gray-300">{PHASES[active].text}</p>
            </div>
          )}
        </div>

        {/* Mobile: vertical timeline */}
        <ol className="relative mt-12 flex flex-col gap-6 lg:hidden">
          <div aria-hidden="true" className="absolute bottom-6 left-[23px] top-6 w-0.5 bg-forest-600/[0.12] dark:bg-white/10" />
          {PHASES.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="reveal relative flex gap-5" style={{ ['--reveal-delay' as string]: `${i * 70}ms` }}>
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-leaf text-white shadow-soft">
                <Icon size={19} aria-hidden="true" />
              </span>
              <div className="card flex-1 p-5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-copper-500">Phase {i + 1}</span>
                <h3 className="heading-3 mt-1 text-base">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65 dark:text-gray-300">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
