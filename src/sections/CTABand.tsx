import { ArrowRight } from 'lucide-react';
import { scrollToId } from '@/hooks/useScroll';
import RecycleSpinner from '@/components/RecycleSpinner';

export default function CTABand() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-forest-600 via-forest-700 to-forest-800 py-20 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(600px 300px at 20% 20%, rgba(122,185,41,0.25), transparent 60%),' +
            'radial-gradient(600px 300px at 80% 90%, rgba(163,198,0,0.18), transparent 60%)',
        }}
      />
      <RecycleSpinner className="mx-auto text-leaf-light/80" size={44} />
      <h2 className="reveal is-visible relative mx-auto mt-6 max-w-2xl px-6 font-display text-3xl font-bold leading-snug text-white md:text-4xl">
        Let&rsquo;s Transform Waste into a Sustainable Future.
      </h2>
      <button onClick={() => scrollToId('contact')} className="btn-primary relative mt-8 !px-9 !py-3.5">
        Start the Conversation <ArrowRight size={17} />
      </button>
    </section>
  );
}
