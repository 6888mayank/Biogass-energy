import { Trash2, Package, FileSignature, Truck } from 'lucide-react';

const STREAMS = [
  {
    icon: Trash2,
    title: 'Waste Treatment Services',
    text: 'Gate fees and contracts for treating non-hazardous industrial, agricultural and municipal wet waste.',
  },
  {
    icon: Package,
    title: 'Recovered Material Sales',
    text: 'Revenue from CBG, raw biogas, FOM/LFOM fertilizers and recovered raw materials sold to industry and farmers.',
  },
  {
    icon: FileSignature,
    title: 'Bulk & Contract-Based Services',
    text: 'Long-term annual contracts with bulk waste generators for assured volumes and dedicated capacity.',
  },
  {
    icon: Truck,
    title: 'Waste Collection & Segregation',
    text: 'Charges for organised collection, transport and source-segregation support across our service region.',
  },
];

export default function BusinessModel() {
  return (
    <section id="business-model" className="section-pad bg-forest-600 text-white">
      <div className="container-x">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="eyebrow !text-leaf-light">Business Model</span>
          <h2 className="font-display text-3xl font-bold leading-tight md:text-4xl">Four complementary revenue streams</h2>
          <p className="mt-4 text-white/80">
            Services balance product sales, so income is resilient across market cycles.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STREAMS.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              className="reveal group flex flex-col rounded-3xl border border-white/[0.12] bg-white/[0.06] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-leaf/40 hover:bg-white/10"
              style={{ ['--reveal-delay' as string]: `${i * 80}ms` }}
            >
              <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-leaf/20 text-leaf-light transition-transform duration-300 group-hover:scale-110">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
