import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO, EXPERTISES, NAV_LINKS } from '../../data/content';
import { scrollToSection } from '../../hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      // Unique Section 9 Transition: center-out gold hairline sweep + staggered column lift
      gsap.fromTo(
        '.footer-gold-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 92%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.footer-col',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#0B1238] text-white border-t border-white/10 arch-grid-dark"
    >
      {/* Top gold architectural accent bar */}
      <div className="footer-gold-line h-[2px] w-full origin-center bg-gradient-to-r from-transparent via-[#F5B923] to-transparent opacity-80" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="footer-col lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-18 items-center justify-center rounded-sm bg-white p-1.5 shadow-lg">
                <img
                  src="/images/logo-fab.jpg"
                  alt="Logo FAB CONSTRUCTION"
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold tracking-[0.06em] text-white">
                  {CONTACT_INFO.shortName}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5B923]">
                  {CONTACT_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              FIABILITY AFRICA BUILDING CONSTRUCTION accompagne particuliers, entreprises et
              organisations dans leurs projets de BTP, génie civil, études techniques,
              installations électriques, plomberie et forages.
            </p>

            <div className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-white/80">
              <span className="h-2 w-2 rounded-full bg-[#F5B923]" />
              <span>Ingénierie · Construction · Infrastructures</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="footer-col lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5B923]">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/75 hover:text-white transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[#F5B923]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="footer-col lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5B923]">
              Nos Expertises
            </h3>
            <ul className="space-y-2">
              {EXPERTISES.map((exp) => (
                <li key={exp.id}>
                  <a
                    href="#expertises"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#expertises');
                    }}
                    className="text-xs sm:text-sm text-white/70 hover:text-[#F5B923] transition-colors line-clamp-1"
                  >
                    {exp.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-col lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5B923]">
              Coordonnées
            </h3>

            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#F5B923] shrink-0 mt-1" />
                <div className="flex flex-col space-y-1">
                  {CONTACT_INFO.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="hover:text-[#F5B923] transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#F5B923] shrink-0" />
                <a
                  href={CONTACT_INFO.emailHref}
                  className="hover:text-[#F5B923] transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#F5B923] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50">
          <p>
            © {year} {CONTACT_INFO.company}. Tous droits réservés.
          </p>
          <p className="text-white/45">
            Conception architecturale &amp; ingénierie — Cameroun
          </p>
        </div>
      </div>
    </footer>
  );
};
