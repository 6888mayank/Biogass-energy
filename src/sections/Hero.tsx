import { ArrowRight, Leaf, MapPin } from 'lucide-react';
import { scrollToId } from '@/hooks/useScroll';

const CHIPS = ['Waste Management', 'Resource Recovery', 'Sustainable Manufacturing', 'Circular Economy'];

const LEAVES = [
  { left: '8%', size: 16, delay: '0s', duration: '13s' },
  { left: '22%', size: 11, delay: '3s', duration: '16s' },
  { left: '41%', size: 14, delay: '6s', duration: '14s' },
  { left: '58%', size: 10, delay: '1.5s', duration: '17s' },
  { left: '74%', size: 15, delay: '4.5s', duration: '15s' },
  { left: '88%', size: 12, delay: '8s', duration: '18s' },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden bg-forest-600 pt-24 pb-16">
      {/* Layered gradient background (stands in for plant/foliage imagery) */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(1100px 520px at 85% -10%, rgba(122,185,41,0.35), transparent 60%),' +
            'radial-gradient(900px 500px at -10% 110%, rgba(163,198,0,0.22), transparent 55%),' +
            'linear-gradient(160deg, #073226 0%, #0B4D3A 45%, #0a3f30 75%, #073226 100%)',
        }}
      />
      {/* Subtle foliage texture */}
      <svg aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 w-full text-forest-800/60" viewBox="0 0 1440 160" preserveAspectRatio="none" fill="currentColor">
        <path d="M0,120 C180,70 320,140 520,100 C720,60 900,150 1100,110 C1280,75 1380,120 1440,100 L1440,160 L0,160 Z" />
        <path d="M0,140 C240,100 420,160 640,130 C860,100 1040,160 1240,140 C1340,130 1400,150 1440,145 L1440,160 L0,160 Z" opacity="0.6" />
      </svg>

      {/* Floating leaf particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {LEAVES.map((leaf, i) => (
          <svg
            key={i}
            className="animate-float-leaf absolute bottom-[-24px] text-leaf-light"
            style={{ left: leaf.left, animationDelay: leaf.delay, animationDuration: leaf.duration }}
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C7 7 4 11 4 15a8 8 0 0 0 16 0c0-4-3-8-8-13z" />
          </svg>
        ))}
      </div>

      <div className="container-x relative z-10">
        <div className="max-w-3xl">
          <p className="reveal is-visible inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-leaf-light backdrop-blur-md">
            <MapPin size={14} aria-hidden="true" /> Jaunpur, Uttar Pradesh
          </p>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.15] text-white sm:text-5xl lg:text-6xl">
            Transforming Waste into Valuable Resources
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Non-hazardous waste treatment, material recovery, Biogas/CBG and organic fertilizer — built for a circular
            economy.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button onClick={() => scrollToId('contact')} className="btn-primary !px-8 !py-3.5 text-[15px]">
              Partner With Us <ArrowRight size={17} />
            </button>
            <button
              onClick={() => scrollToId('what-we-do')}
              className="btn !border-2 !border-white/60 !bg-transparent !px-8 !py-3.5 !text-[15px] !text-white hover:!bg-white hover:!text-forest-600"
            >
              Our Services
            </button>
          </div>

          <ul className="mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CHIPS.map((chip) => (
              <li
                key={chip}
                className="glass-chip flex items-center gap-2.5 text-sm font-medium text-white/95 shadow-glass"
              >
                <Leaf size={15} className="shrink-0 text-leaf-light" aria-hidden="true" />
                {chip}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Curved divider into next section */}
      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[54px] w-full text-offwhite dark:text-forest-900 md:h-[80px]"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,48 C240,96 480,0 720,32 C960,64 1200,88 1440,40 L1440,90 L0,90 Z" />
      </svg>
    </section>
  );
}
