import { useState } from 'react';
import {
  Tractor,
  Truck,
  Container,
  Flame,
  Zap,
  Split,
  Sprout,
  FlaskConical,
  ChevronDown,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { useInView } from '@/hooks/useReveal';

interface Step {
  icon: typeof Tractor;
  title: string;
  text: string;
}

const STEPS: Step[] = [
  {
    icon: Tractor,
    title: 'Feedstock Sourcing',
    text: 'Cattle & poultry dung, agri-residue (paddy straw, sugarcane press mud), food-processing waste and segregated municipal wet waste.',
  },
  {
    icon: Truck,
    title: 'Logistics & Pre-treatment',
    text: 'Transport and storage of incoming waste, followed by sorting, shredding and slurry preparation for digestion.',
  },
  {
    icon: Container,
    title: 'Anaerobic Digestion',
    text: 'Sealed digester tanks host anaerobic microbes that break down organic matter and release raw biogas.',
  },
  {
    icon: Flame,
    title: 'Biogas Upgradation',
    text: 'H2S, moisture and CO2 are removed to reach 90%+ methane purity, ready for compression.',
  },
  {
    icon: Zap,
    title: 'Energy Output',
    text: 'Compressed Bio Gas (CBG) for vehicles and piped gas — or raw biogas for heat and gas-genset electricity.',
  },
  {
    icon: Split,
    title: 'Solid–Liquid Separation',
    text: 'Digested slurry is passed through a screw press / decanter to split into solid and liquid streams.',
  },
  {
    icon: Sprout,
    title: 'Organic Fertilizer',
    text: 'The separated streams become FOM (solid fermented organic manure) and LFOM (liquid fermented organic manure).',
  },
  {
    icon: FlaskConical,
    title: 'Quality Testing & Packaging',
    text: 'Outputs are tested for quality parameters and packed for sale to farmers, distributors and industry.',
  },
];

/** "From Waste to Wealth" — animated stepper. Horizontal on desktop, vertical on mobile. */
export default function Process() {
  const [openStep, setOpenStep] = useState<number>(0);
  const { ref: flowRef, inView: flowVisible } = useInView<HTMLDivElement>(0.2);

  return (
    <section id="process" className="section-pad bg-offwhite dark:bg-forest-900">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Process"
          title={
            <>
              From <span className="text-copper-500">Waste</span> to{' '}
              <span className="text-forest-500">Wealth</span>
            </>
          }
          subtitle="Eight connected steps turn incoming waste into clean energy, fertilizer and recovered materials. Click a step to expand the details."
        />

        {/* Desktop: horizontal flow */}
        <div ref={flowRef} className="relative mt-16 hidden lg:block">
          {/* Connecting lines that draw on scroll (Row 1 and Row 2) */}
          <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-8 h-0.5 overflow-hidden bg-forest-600/[0.12] dark:bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-leaf to-lime-accent transition-all duration-[1400ms] ease-out"
              style={{ width: flowVisible ? '100%' : '0%' }}
            />
          </div>
          <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-[214px] h-0.5 overflow-hidden bg-forest-600/[0.12] dark:bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-leaf to-lime-accent transition-all delay-300 duration-[1400ms] ease-out"
              style={{ width: flowVisible ? '100%' : '0%' }}
            />
          </div>
          <div className="grid grid-cols-4 gap-x-6 gap-y-10">
            {STEPS.map(({ icon: Icon, title }, i) => {
              const open = openStep === i;
              return (
                <button
                  key={title}
                  onClick={() => setOpenStep(open ? -1 : i)}
                  aria-expanded={open}
                  className={`reveal relative flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1 ${
                    i >= 4 ? 'mt-14' : ''
                  }`}
                  style={{ ['--reveal-delay' as string]: `${i * 70}ms` }}
                >
                  <span
                    className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full ring-4 ring-offwhite transition-colors duration-300 dark:ring-forest-900 ${
                      open
                        ? 'bg-forest-600 text-leaf-light'
                        : 'bg-white text-forest-600 shadow-soft dark:bg-forest-800 dark:text-leaf'
                    }`}
                  >
                    <Icon size={24} aria-hidden="true" />
                    <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-copper-500 text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                  </span>
                  <span className="mt-3 text-sm font-semibold text-charcoal dark:text-gray-100">{title}</span>
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className={`mt-1 text-copper-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                  />
                </button>
              );
            })}
          </div>

          {/* Expanded detail panel */}
          {openStep >= 0 && (
            <div className="mx-auto mt-10 max-w-2xl rounded-3xl bg-forest-600 p-7 text-center text-white shadow-lift">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-leaf-light">
                Step {openStep + 1} — {STEPS[openStep].title}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/85">{STEPS[openStep].text}</p>
            </div>
          )}
        </div>

        {/* Mobile: vertical stepper */}
        <ol className="relative mt-12 flex flex-col gap-4 lg:hidden">
          <div aria-hidden="true" className="absolute bottom-6 left-[27px] top-6 w-0.5 bg-forest-600/[0.12] dark:bg-white/10" />
          {STEPS.map(({ icon: Icon, title, text }, i) => {
            const open = openStep === i;
            return (
              <li key={title} className="reveal relative" style={{ ['--reveal-delay' as string]: `${i * 60}ms` }}>
                <button
                  onClick={() => setOpenStep(open ? -1 : i)}
                  aria-expanded={open}
                  className={`flex w-full items-center gap-4 rounded-3xl bg-white p-4 text-left shadow-soft transition-all dark:bg-forest-800 ${
                    open ? 'ring-2 ring-leaf' : ''
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                      open ? 'bg-forest-600 text-leaf-light' : 'bg-forest-600/10 text-forest-600 dark:bg-leaf/15 dark:text-leaf'
                    }`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-widest text-copper-500">
                      Step {i + 1}
                    </span>
                    <span className="block text-sm font-semibold text-charcoal dark:text-gray-100">{title}</span>
                  </span>
                  <ChevronDown
                    size={17}
                    aria-hidden="true"
                    className={`shrink-0 text-copper-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                {open && (
                  <p className="mt-2 rounded-2xl bg-forest-600/5 px-5 py-4 text-sm leading-relaxed text-charcoal/75 dark:bg-white/5 dark:text-gray-300">
                    {text}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
