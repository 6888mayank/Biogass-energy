import { Factory, Building2, Recycle, Landmark, Truck, Wheat, Boxes } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const AUDIENCES = [
  { icon: Factory, label: 'Manufacturing units' },
  { icon: Building2, label: 'Commercial establishments & bulk waste generators' },
  { icon: Recycle, label: 'Recycling businesses' },
  { icon: Landmark, label: 'Municipal bodies' },
  { icon: Truck, label: 'Waste collection agencies & aggregators' },
  { icon: Wheat, label: 'Dairy, poultry & agri producers' },
  { icon: Boxes, label: 'Industrial raw-material traders' },
];

export default function Audience() {
  return (
    <section id="who-we-serve" className="section-pad bg-offwhite dark:bg-forest-900">
      <div className="container-x">
        <SectionHeading
          eyebrow="Who We Serve"
          title="Partners across the waste and agriculture value chain"
          subtitle="From a single factory to an entire municipal stream — if you generate, collect or trade waste, we can work together."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {AUDIENCES.map(({ icon: Icon, label }, i) => (
            <li
              key={label}
              className="reveal card card-hover flex items-center gap-4 p-5"
              style={{ ['--reveal-delay' as string]: `${i * 60}ms` }}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-leaf/[0.12] text-forest-600 dark:bg-leaf/15 dark:text-leaf">
                <Icon size={21} aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold leading-snug text-charcoal dark:text-gray-100">{label}</span>
            </li>
          ))}
          <li
            className="reveal flex items-center justify-center rounded-3xl bg-gradient-to-br from-forest-600 to-forest-800 p-5 text-center text-sm font-semibold text-white shadow-lift"
            style={{ ['--reveal-delay' as string]: '420ms' }}
          >
            Not listed? <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="ml-2 underline underline-offset-4 hover:text-leaf-light">Talk to us</button>
          </li>
        </ul>
      </div>
    </section>
  );
}
