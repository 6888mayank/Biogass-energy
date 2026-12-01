import { Leaf, Layers, ShieldCheck, Globe2 } from 'lucide-react';
import CurvedDivider from '@/components/CurvedDivider';

const SOLUTIONS = [
  {
    icon: Leaf,
    title: 'Sustainable Waste Treatment',
    text: 'Non-hazardous waste is treated through controlled, environmentally responsible processes instead of open dumping.',
  },
  {
    icon: Layers,
    title: 'Material Recovery & Resource Utilisation',
    text: 'Usable fractions are separated and converted into biogas, CBG, organic fertilizer and industrial raw materials.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible Waste Disposal',
    text: 'Only compliant, documented disposal routes are used — protecting soil, water and community health.',
  },
  {
    icon: Globe2,
    title: 'Circular Economy Development',
    text: 'Outputs feed back into agriculture and industry, closing the loop locally in eastern Uttar Pradesh.',
  },
];

export default function Solution() {
  return (
    <section id="what-we-do" className="relative bg-gradient-to-b from-forest-600 to-forest-800 pt-20 text-white md:pt-28">
      <div className="container-x pb-16 md:pb-20">
        <div className="reveal mx-auto max-w-3xl text-center">
          <span className="eyebrow !text-leaf-light">Our Solution</span>
          <h2 className="font-display text-3xl font-bold leading-tight md:text-4xl">
            Integrated Waste Treatment &amp; Resource Recovery
          </h2>
          <p className="mt-4 text-white/80">
            One coordinated system that accepts waste, extracts every bit of value and returns clean outputs to the
            market.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {SOLUTIONS.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              className="reveal group flex gap-5 rounded-3xl border border-white/[0.12] bg-white/[0.06] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-leaf/40 hover:bg-white/10"
              style={{ ['--reveal-delay' as string]: `${i * 90}ms` }}
            >
              <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-leaf/20 text-leaf-light transition-transform duration-300 group-hover:scale-110">
                <Icon size={24} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CurvedDivider className="text-offwhite dark:text-forest-900" />
    </section>
  );
}
