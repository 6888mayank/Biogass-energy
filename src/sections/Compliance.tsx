import { Ruler, Activity, FileCheck, BadgeCheck } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const ITEMS = [
  {
    icon: Ruler,
    title: 'Plant Design & Commissioning Support',
    text: 'Technical approach planned for digester design, installation and commissioning support.',
  },
  {
    icon: Activity,
    title: 'Operations & Maintenance Monitoring',
    text: 'Planned monitoring of pH, temperature and gas pressure for stable digestion performance.',
  },
  {
    icon: FileCheck,
    title: 'Approvals & Licensing Support',
    text: 'Approach planned for Pollution Control Board approvals and factory licences.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality Testing — FCO Compliant',
    text: 'Capability planned for N-P-K, moisture and heavy-metal testing of fertilizer outputs.',
  },
  {
    icon: BadgeCheck,
    title: 'Green Fuel Certification',
    text: 'Certification pathway for green fuel to be pursued as operations scale.',
  },
  {
    icon: BadgeCheck,
    title: 'Carbon-Credit Readiness',
    text: 'Documentation and process readiness planned for future carbon-credit participation.',
  },
];

export default function Compliance() {
  return (
    <section id="compliance" className="section-pad bg-white dark:bg-forest-800/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Compliance & Technical Support"
          title="Built for compliance, engineered for reliability"
          subtitle="Our approach and capabilities are planned as we establish operations — not yet held certifications."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              className="reveal card card-hover flex gap-4 p-6"
              style={{ ['--reveal-delay' as string]: `${i * 60}ms` }}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-accent/[0.08] text-navy-accent dark:bg-white/10 dark:text-sky-300">
                <Icon size={21} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-charcoal dark:text-gray-100">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65 dark:text-gray-300">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
