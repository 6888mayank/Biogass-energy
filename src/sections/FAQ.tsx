import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';

const FAQS = [
  {
    q: 'What waste do you accept?',
    a: 'We accept non-hazardous waste only — including cattle and poultry dung, agricultural residue such as paddy straw and sugarcane press mud, food-processing waste and segregated municipal wet waste. We do not handle hazardous, toxic or biomedical waste.',
  },
  {
    q: 'Do you offer pickup?',
    a: 'Yes — organised waste collection, transport and segregation support is part of our service offering for bulk generators within our service region. Contact us with your location and volumes to discuss logistics.',
  },
  {
    q: 'What is CBG?',
    a: 'Compressed Bio Gas (CBG) is raw biogas that has been purified — removing H2S, moisture and CO2 — to reach 90%+ methane purity and compressed for use as a green vehicle fuel or piped gas, fully interchangeable with natural gas.',
  },
  {
    q: 'What is the difference between FOM and LFOM?',
    a: 'FOM (Fermented Organic Manure) is the solid fraction of digested slurry — a bio-fertilizer enriched with beneficial microbes that improves soil organic carbon and structure. LFOM (Liquid Fermented Organic Manure) is the nutrient-dense liquid fraction, suited to drip irrigation and foliar spray.',
  },
  {
    q: 'How can businesses partner with us?',
    a: 'Bulk waste generators, recyclers, municipal bodies, agri-producers and traders can reach out through our contact form or phone. We typically start with a waste-profile discussion, then agree volumes, logistics and a service or offtake arrangement.',
  },
  {
    q: 'Which regions do you serve?',
    a: 'We are based in Jaunpur, Uttar Pradesh, and primarily serve eastern Uttar Pradesh. Collection and partnership possibilities beyond this region are evaluated case by case — get in touch to discuss.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="section-pad bg-white dark:bg-forest-800/40">
      <div className="container-x">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />

        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-4">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.q}
                className={`reveal card overflow-hidden ${isOpen ? 'ring-1 ring-leaf/50' : ''}`}
                style={{ ['--reveal-delay' as string]: `${i * 60}ms` }}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-semibold text-charcoal dark:text-gray-100">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 text-copper-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-charcoal/70 dark:text-gray-300">{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
