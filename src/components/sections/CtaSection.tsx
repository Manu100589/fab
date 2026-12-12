import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, PhoneCall } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { scrollToSection } from '../../hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

export const CtaSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Unique Section 7 Transition: Cinema-Scope aperture expansion + blur-to-sharp reveal
      gsap.fromTo(
        sectionRef.current,
        { clipPath: 'inset(7% 4% 7% 4% round 20px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            end: 'top 25%',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        bgRef.current,
        { scale: 1.14, yPercent: -8 },
        {
          scale: 1.0,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.cta-reveal',
        { y: 32, opacity: 0, filter: 'blur(10px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.0,
          stagger: 0.13,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0D1647] py-28 lg:py-36 text-white"
    >
      {/* Background Architectural Image with Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgRef}
          src="/images/cta-architecture.webp"
          alt="Façade architecturale contemporaine illuminée au crépuscule"
          loading="lazy"
          className="h-full w-full object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1238]/92 via-[#17246F]/82 to-[#0B1238]/88" />
        <div className="absolute inset-0 arch-grid-dark opacity-60" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="cta-reveal inline-flex items-center gap-3 mb-6">
          <span className="h-[2px] w-8 bg-[#F5B923]" />
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#F5B923]">
            LANCEZ VOTRE PROJET AVEC FAB CONSTRUCTION
          </span>
          <span className="h-[2px] w-8 bg-[#F5B923]" />
        </div>

        <h2 className="cta-reveal font-display text-3xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[1.04] tracking-[-0.025em] text-white">
          UN PROJET DE CONSTRUCTION ?
          <br />
          <span className="text-[#F5B923]">DONNONS-LUI VIE.</span>
        </h2>

        <p className="cta-reveal mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/85">
          Confiez-nous vos ambitions et échangeons sur les solutions adaptées à votre projet.
        </p>

        <div className="cta-reveal mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            href="#contact"
            onClick={() => scrollToSection('#contact')}
            className="group inline-flex items-center gap-3 bg-[#F5B923] px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#17246F] transition-all duration-300 hover:bg-white shadow-[0_16px_40px_rgba(245,185,35,0.28)]"
          >
            <span>Demander un devis</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>

          <MagneticButton
            href="#contact"
            onClick={() => scrollToSection('#contact')}
            className="group inline-flex items-center gap-3 border border-white/35 bg-white/5 backdrop-blur-md px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-[#F5B923] hover:bg-[#17246F]/85"
          >
            <PhoneCall className="h-4 w-4 text-[#F5B923]" />
            <span>Nous contacter</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};
