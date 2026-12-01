import { useState } from 'react';
import { Menu, X, Moon, Sun, ArrowRight } from 'lucide-react';
import Logo from '@/components/Logo';
import { useScrollSpy, useScrolled, scrollToId } from '@/hooks/useScroll';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'what-we-do', label: 'What We Do' },
  { id: 'process', label: 'Process' },
  { id: 'products', label: 'Products' },
  { id: 'market', label: 'Market' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  dark: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ dark, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const active = useScrollSpy(LINKS.map((l) => l.id));

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-offwhite/90 shadow-soft backdrop-blur-lg dark:bg-forest-900/90'
          : 'bg-forest-800/30 backdrop-blur-sm'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-4 md:h-20" aria-label="Main navigation">
        <Logo inverted={!scrolled} />

        <ul className="hidden items-center gap-1 xl:flex">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            const linkCls = scrolled
              ? isActive
                ? 'bg-forest-600/10 text-forest-600 dark:bg-leaf/15 dark:text-leaf'
                : 'text-charcoal/80 hover:text-forest-600 dark:text-gray-200 dark:hover:text-leaf'
              : isActive
                ? 'bg-white/15 text-leaf-light'
                : 'text-white/85 hover:text-white';
            return (
              <li key={link.id}>
                <button
                  onClick={() => go(link.id)}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf ${linkCls}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {link.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className={`rounded-full p-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf ${
              scrolled
                ? 'text-charcoal/75 hover:bg-forest-600/10 hover:text-forest-600 dark:text-gray-200 dark:hover:text-leaf'
                : 'text-white/85 hover:bg-white/15 hover:text-white'
            }`}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button onClick={() => go('contact')} className="btn-primary hidden !py-2.5 !text-[13px] md:inline-flex">
            Get a Quote <ArrowRight size={16} />
          </button>

          <button
            onClick={() => setOpen((o) => !o)}
            className={`rounded-full p-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-leaf xl:hidden ${
              scrolled ? 'text-forest-600 dark:text-gray-100' : 'text-white'
            }`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-forest-600/10 bg-offwhite/95 backdrop-blur-lg dark:border-white/10 dark:bg-forest-900/95 xl:hidden">
          <ul className="container-x flex flex-col gap-1 py-4">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => go(link.id)}
                  className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium ${
                    active === link.id
                      ? 'bg-forest-600/10 text-forest-600 dark:bg-leaf/15 dark:text-leaf'
                      : 'text-charcoal/80 dark:text-gray-200'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li className="mt-2">
              <button onClick={() => go('contact')} className="btn-primary w-full">
                Get a Quote <ArrowRight size={16} />
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
