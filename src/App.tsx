import { useState } from 'react';
import Navbar from '@/sections/Navbar';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Problem from '@/sections/Problem';
import Solution from '@/sections/Solution';
import Process from '@/sections/Process';
import Products from '@/sections/Products';
import Audience from '@/sections/Audience';
import Market from '@/sections/Market';
import WhyUs from '@/sections/WhyUs';
import BusinessModel from '@/sections/BusinessModel';
import Compliance from '@/sections/Compliance';
import Roadmap from '@/sections/Roadmap';
import Investment from '@/sections/Investment';
import Leadership from '@/sections/Leadership';
import FAQ from '@/sections/FAQ';
import Contact from '@/sections/Contact';
import { INTEREST_OPTIONS, type InterestOption } from '@/data/contact';
import CTABand from '@/sections/CTABand';
import Footer from '@/sections/Footer';
import FloatingButtons from '@/sections/FloatingButtons';
import { useRevealOnScroll } from '@/hooks/useReveal';
import { useDarkMode } from '@/hooks/useDarkMode';

export default function App() {
  useRevealOnScroll();
  const { dark, toggle } = useDarkMode();
  const [preselection, setPreselection] = useState<{ interest: string; key: number }>({
    interest: '',
    key: 0,
  });

  const handleEnquire = (interest: string) => {
    setPreselection((prev) => ({
      interest: INTEREST_OPTIONS.includes(interest as InterestOption) ? interest : 'Other',
      key: prev.key + 1,
    }));
    // Nudge the contact section to re-read the preselection on repeat clicks.
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="min-h-screen bg-offwhite dark:bg-forest-900">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest-600 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar dark={dark} onToggleTheme={toggle} />

      <main id="main">
        <Hero />
        <About />
        <Problem />
        <Solution />
        <Process />
        <Products onEnquire={handleEnquire} />
        <Audience />
        <Market />
        <WhyUs />
        <BusinessModel />
        <Compliance />
        <Roadmap />
        <Investment />
        <Leadership />
        <FAQ />
        <Contact preselectedInterest={preselection.interest} preselectKey={preselection.key} />
        <CTABand />
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
