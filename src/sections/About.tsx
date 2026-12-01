import { Eye, Target, BadgeCheck, MapPin, Factory, Sprout, Recycle, Flame } from 'lucide-react';

const BADGES = [
  { icon: Factory, label: 'Micro MSME' },
  { icon: BadgeCheck, label: 'Est. 17 Aug 2026' },
  { icon: MapPin, label: 'Jaunpur, Uttar Pradesh' },
];

export default function About() {
  return (
    <section id="about" className="section-pad bg-offwhite dark:bg-forest-900">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Story column */}
          <div className="reveal">
            <span className="eyebrow">About Us</span>
            <h2 className="heading-2">An emerging force in India&rsquo;s waste-to-wealth movement</h2>
            <p className="mt-5 leading-relaxed text-charcoal/75 dark:text-gray-300">
              Ecoflame Biopower Private Limited is an emerging manufacturing enterprise focused on non-hazardous waste
              treatment, responsible disposal and sustainable material recovery. From our base in Jaunpur, Uttar
              Pradesh, we are building operations that convert what others discard into energy, fertilizer and raw
              materials.
            </p>
            <p className="mt-4 leading-relaxed text-charcoal/75 dark:text-gray-300">
              Beyond the plant gate, our work creates local employment, strengthens regional waste infrastructure and
              contributes directly to India&rsquo;s circular economy — keeping valuable resources in use and out of
              landfills.
            </p>

            <ul className="mt-7 flex flex-wrap gap-3">
              {BADGES.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full bg-forest-600/[0.08] px-4 py-2 text-xs font-semibold text-forest-600 ring-1 ring-forest-600/15 dark:bg-leaf/10 dark:text-leaf-light dark:ring-leaf/25"
                >
                  <Icon size={14} aria-hidden="true" /> {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Vision & Mission cards + illustration */}
          <div className="flex flex-col gap-6">
            <div
              className="reveal card card-hover relative overflow-hidden p-8"
              style={{ ['--reveal-delay' as string]: '80ms' }}
            >
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[80px] bg-leaf/10" aria-hidden="true" />
              <Eye className="text-copper-500" size={30} aria-hidden="true" />
              <h3 className="heading-3 mt-4">Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70 dark:text-gray-300">
                To become a trusted sustainable waste management enterprise, transforming waste into valuable resources
                while promoting environmental protection and responsible industrial growth.
              </p>
            </div>

            <div
              className="reveal card card-hover relative overflow-hidden p-8"
              style={{ ['--reveal-delay' as string]: '160ms' }}
            >
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[80px] bg-copper-100/50" aria-hidden="true" />
              <Target className="text-forest-500" size={30} aria-hidden="true" />
              <h3 className="heading-3 mt-4">Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70 dark:text-gray-300">
                To establish efficient waste treatment and resource recovery operations through responsible
                manufacturing practices, environmental compliance, resource conservation and sustainable business
                development.
              </p>
            </div>

            {/* Organic illustration */}
            <div
              className="reveal relative hidden overflow-hidden rounded-3xl bg-gradient-to-br from-forest-600 to-forest-800 p-8 text-white sm:block"
              style={{ ['--reveal-delay' as string]: '240ms' }}
              role="img"
              aria-label="Illustration of organic waste transforming into energy and fertilizer"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10" title="Organic & agri waste">
                  <Recycle size={26} className="text-leaf-light" aria-hidden="true" />
                </div>
                <svg width="64" height="16" viewBox="0 0 64 16" fill="none" aria-hidden="true">
                  <path d="M0 8h52m0 0-6-5m6 5-6 5" stroke="#7AB929" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10" title="Clean Biogas / CBG">
                    <Flame size={24} className="text-copper-300" aria-hidden="true" />
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10" title="Organic Fertilizer">
                    <Sprout size={24} className="text-lime-accent" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <p className="mt-5 font-display text-lg font-semibold leading-snug">
                Every tonne of waste is a resource waiting for the right process.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
