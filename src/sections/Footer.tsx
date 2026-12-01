import { Phone, Mail, MapPin } from 'lucide-react';
import Logo from '@/components/Logo';
import { CONTACT } from '@/data/contact';
import { scrollToId } from '@/hooks/useScroll';

const QUICK_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'what-we-do', label: 'What We Do' },
  { id: 'process', label: 'Process' },
  { id: 'products', label: 'Products & Services' },
  { id: 'market', label: 'Market' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'faq', label: 'FAQ' },
];

export default function Footer() {
  return (
    <footer className="bg-forest-800 pt-16 pb-8 text-white">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo inverted />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Transforming Waste into Valuable Resources for a Sustainable Future — waste treatment, biogas and organic
              fertilizer from Jaunpur, Uttar Pradesh.
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-leaf-light">Quick Links</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToId(link.id)}
                    className="text-sm text-white/70 transition-colors hover:text-leaf-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-leaf-light">Contact</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/70">
              {CONTACT.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-start gap-2.5 hover:text-leaf-light">
                    <Phone size={15} className="mt-0.5 shrink-0" aria-hidden="true" /> {phone}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-2.5 break-all hover:text-leaf-light">
                  <Mail size={15} className="mt-0.5 shrink-0" aria-hidden="true" /> {CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" /> {CONTACT.address}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-leaf-light">Company</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/70">
              <li>Micro MSME — Registered in India</li>
              <li>Incorporated 17 August 2026</li>
              <li>Jaunpur, Uttar Pradesh – 222161</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-white/55">© 2026 Ecoflame Biopower Private Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
