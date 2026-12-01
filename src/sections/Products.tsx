import { Flame, Sprout, Droplets, Truck, PackageCheck, Handshake, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { scrollToId } from '@/hooks/useScroll';

interface ProductCard {
  icon: typeof Flame;
  title: string;
  subtitle: string;
  text: string;
  interest: string;
  highlight?: boolean;
}

const CARDS: ProductCard[] = [
  {
    icon: Flame,
    title: 'Biogas & Compressed Bio Gas (CBG)',
    subtitle: 'Energy',
    text: 'Raw biogas for heat and gas-genset electricity, or upgraded CBG with 90%+ methane purity for vehicles and piped gas.',
    interest: 'Biogas-CBG',
    highlight: true,
  },
  {
    icon: Sprout,
    title: 'FOM — Fermented Organic Manure',
    subtitle: 'Organic Fertilizer',
    text: 'Solid bio-fertilizer enriched with beneficial microbes (Azotobacter, Rhizobium, mycorrhiza) that improves organic carbon and soil structure.',
    interest: 'FOM-LFOM Fertilizer',
  },
  {
    icon: Droplets,
    title: 'LFOM — Liquid Fermented Organic Manure',
    subtitle: 'Organic Fertilizer',
    text: 'Nutrient-dense liquid bio-fertilizer designed for drip irrigation and foliar spray application.',
    interest: 'FOM-LFOM Fertilizer',
  },
];

const SERVICES = [
  { icon: Truck, label: 'Waste Collection & Segregation', interest: 'Waste Collection' },
  { icon: PackageCheck, label: 'Non-Hazardous Waste Treatment', interest: 'Waste Treatment' },
  { icon: PackageCheck, label: 'Material Recovery', interest: 'Other' },
  { icon: PackageCheck, label: 'Recycling-Oriented Processing', interest: 'Other' },
  { icon: PackageCheck, label: 'Responsible Waste Disposal', interest: 'Waste Treatment' },
  { icon: PackageCheck, label: 'Industrial Waste Management Support', interest: 'Waste Treatment' },
];

interface ProductsProps {
  onEnquire?: (interest: string) => void;
}

export default function Products({ onEnquire }: ProductsProps) {
  const enquire = (interest: string) => {
    if (onEnquire) {
      onEnquire(interest);
    } else {
      scrollToId('contact');
    }
  };

  return (
    <section id="products" className="section-pad bg-white dark:bg-forest-800/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Products & Services"
          title="What we produce — and what we take off your hands"
          subtitle="A circular portfolio: clean energy, organic fertilizer, and end-to-end waste services."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {CARDS.map(({ icon: Icon, title, subtitle, text, interest, highlight }, i) => (
            <article
              key={title}
              className={`reveal card card-hover flex flex-col p-7 ${
                highlight ? 'ring-2 ring-leaf' : ''
              }`}
              style={{ ['--reveal-delay' as string]: `${i * 90}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-forest-600/[0.08] text-forest-600 dark:bg-leaf/10 dark:text-leaf">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <span className="rounded-full bg-copper-100/60 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-copper-600">
                  {subtitle}
                </span>
              </div>
              <h3 className="heading-3 mt-5 text-lg">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/65 dark:text-gray-300">{text}</p>
              <button onClick={() => enquire(interest)} className="btn-outline mt-6 w-full !py-2.5">
                <Handshake size={15} /> Enquire
              </button>
            </article>
          ))}
        </div>

        <h3 className="reveal mt-16 text-center font-display text-xl font-bold text-forest-600 dark:text-forest-100">
          Services
        </h3>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, label, interest }, i) => (
            <li
              key={label}
              className="reveal"
              style={{ ['--reveal-delay' as string]: `${i * 60}ms` }}
            >
              <button
                onClick={() => enquire(interest)}
                className="group card card-hover flex w-full items-center gap-4 p-5 text-left"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-copper-100/60 text-copper-500 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span className="flex-1 text-sm font-semibold text-charcoal dark:text-gray-100">{label}</span>
                <ArrowRight size={15} className="shrink-0 text-charcoal/30 transition-all group-hover:translate-x-1 group-hover:text-forest-600 dark:text-gray-500 dark:group-hover:text-leaf" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>

        <p className="reveal mt-10 text-center text-xs italic text-charcoal/50 dark:text-gray-400">
          Products and services are proposed offerings.
        </p>
      </div>
    </section>
  );
}
