import { Trash2, Factory, IndianRupee, Recycle } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import RecycleSpinner from '@/components/RecycleSpinner';

const PROBLEMS = [
  {
    icon: Trash2,
    title: 'Increasing Waste Accumulation',
    text: 'Cities and industries generate more waste every year than existing systems can absorb.',
  },
  {
    icon: Factory,
    title: 'Limited Waste Processing Infrastructure',
    text: 'Most regions lack organised treatment capacity, so waste is dumped rather than processed.',
  },
  {
    icon: IndianRupee,
    title: 'High Processing & Operational Costs',
    text: 'Unorganised handling inflates costs for generators and discourages responsible disposal.',
  },
  {
    icon: Recycle,
    title: 'Inefficient Resource Recovery',
    text: 'Valuable energy and material locked in waste is lost instead of recovered and reused.',
  },
];

/** Circular center graphic with 4 cards around it on desktop, stacked on mobile. */
export default function Problem() {
  return (
    <section id="problem" className="section-pad bg-white dark:bg-forest-800/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="The Problem We Solve"
          title={
            <>
              India&rsquo;s waste challenge is <span className="text-copper-500">growing faster</span> than its
              infrastructure
            </>
          }
          subtitle="Four structural gaps keep waste out of the economy — and in the ground."
        />

        <div className="relative mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Center graphic — desktop/tablet 2x2 center */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block"
          >
            <div className="flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-forest-600 to-forest-800 ring-8 ring-white shadow-lift dark:ring-forest-900">
              <RecycleSpinner className="text-leaf-light" size={50} />
            </div>
          </div>

          {PROBLEMS.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              className="reveal card card-hover flex flex-col items-center p-8 text-center md:p-10"
              style={{ ['--reveal-delay' as string]: `${i * 90}ms` }}
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-forest-600/[0.08] text-forest-600 ring-1 ring-forest-600/15 dark:bg-leaf/10 dark:text-leaf dark:ring-leaf/25">
                <Icon size={26} aria-hidden="true" />
              </span>
              <h3 className="heading-3 mt-5 text-lg">{title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-charcoal/65 dark:text-gray-300">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
