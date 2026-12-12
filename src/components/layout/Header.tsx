import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { NAV_LINKS, CONTACT_INFO } from '../../data/content';
import { scrollToSection } from '../../hooks/useSmoothScroll';
import { MagneticButton } from '../ui/MagneticButton';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0E1749]/85 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_12px_40px_rgba(11,18,56,0.28)]'
            : 'bg-gradient-to-b from-[#0B1238]/75 to-transparent py-5 border-b border-white/5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#accueil');
            }}
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="FAB CONSTRUCTION — Retour à l'accueil"
          >
            <div className="flex h-11 w-14 items-center justify-center overflow-hidden rounded-sm bg-white p-1 shadow-md ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src="/images/logo-fab.jpg"
                alt="Logo FAB CONSTRUCTION"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-sm sm:text-base font-bold tracking-[0.08em] text-white leading-tight">
                FAB CONSTRUCTION
              </span>
              <span className="hidden sm:block text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5B923]">
                Fiability Africa Building
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="relative text-xs font-medium uppercase tracking-[0.14em] text-white/85 hover:text-white transition-colors py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#F5B923] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <MagneticButton
              href="#contact"
              onClick={() => handleNavClick('#contact')}
              className="group inline-flex items-center gap-2 bg-[#F5B923] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-[#17246F] transition-all duration-300 hover:bg-white hover:text-[#17246F]"
            >
              <span>Demander un devis</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            className="flex lg:hidden h-10 w-10 items-center justify-center border border-white/20 bg-white/5 text-white hover:border-[#F5B923] hover:text-[#F5B923] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden bg-[#0D1647] arch-grid-dark transition-all duration-500 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10 overflow-y-auto">
          <nav aria-label="Navigation mobile" className="flex flex-col gap-2">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                style={{
                  transitionDelay: mobileOpen ? `${idx * 45}ms` : '0ms',
                }}
                className={`group flex items-baseline justify-between border-b border-white/10 py-4 transition-all duration-500 ${
                  mobileOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}
              >
                <span className="font-display text-2xl font-bold tracking-tight text-white group-hover:text-[#F5B923] transition-colors">
                  {link.label}
                </span>
                <span className="text-xs font-mono text-white/40 group-hover:text-[#F5B923]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-5 pt-8">
            <button
              type="button"
              onClick={() => handleNavClick('#contact')}
              className="flex w-full items-center justify-center gap-2 bg-[#F5B923] px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-[#17246F] cursor-pointer"
            >
              <span>Demander un devis</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-white/70 border-t border-white/10 pt-4">
              <a
                href={CONTACT_INFO.phones[0].href}
                className="inline-flex items-center gap-2 hover:text-[#F5B923]"
              >
                <Phone className="h-3.5 w-3.5 text-[#F5B923]" />
                <span>{CONTACT_INFO.phones[0].display}</span>
              </a>
              <span>{CONTACT_INFO.location}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
