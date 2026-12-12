import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Compass } from 'lucide-react';
import { MagneticButton } from '../ui/MagneticButton';
import { HeroSequenceCanvas } from '../ui/HeroSequenceCanvas';
import { scrollToSection } from '../../hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgMediaRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Cinematic initial reveal timeline
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo(
        bgMediaRef.current,
        { scale: 1.12, opacity: 0.75 },
        { scale: 1.03, opacity: 1, duration: 1.6, ease: 'power2.out' },
        0
      )
        .fromTo(
          '.hero-eyebrow',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          0.25
        )
        .fromTo(
          '.hero-title-line',
          { yPercent: 115, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.14 },
          0.4
        )
        .fromTo(
          '.hero-subtitle',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.95 },
          0.75
        )
        .fromTo(
          '.hero-cta-group',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85 },
          0.9
        )
        .fromTo(
          '.hero-meta',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          1.05
        );

      // Scroll-driven parallax + subtle cinematic zoom
      gsap.to(bgMediaRef.current, {
        yPercent: 16,
        scale: 1.14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        yPercent: -10,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Discreet floating architectural accent
      gsap.to('.hero-float-accent', {
        y: -10,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="accueil"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0B1238] pt-28 pb-24 text-white"
    >
      {/* Full-Bleed Animated Video Sequence Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          ref={bgMediaRef}
          className="h-full w-full will-change-transform"
        >
          <HeroSequenceCanvas frameCount={100} fps={20} />
        </div>
        {/* Deep Navy Architectural Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1238]/90 via-[#17246F]/68 to-[#0D1647]/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1238]/95 via-transparent to-[#0B1238]/50" />
        {/* Architectural Blueprint Grid */}
        <div className="absolute inset-0 arch-grid-dark opacity-55" />
      </div>

      {/* Subtle Floating Architectural Graphic Markers */}
      <div
        aria-hidden="true"
        className="hero-float-accent pointer-events-none absolute right-8 top-32 hidden xl:flex flex-col items-end gap-3 text-right opacity-70"
      >
        <div className="flex items-center gap-2 border border-white/15 bg-[#0B1238]/55 backdrop-blur-md px-4 py-2 text-[11px] font-mono tracking-[0.18em] text-white/80">
          <Compass className="h-3.5 w-3.5 text-[#F5B923]" />
          <span>YAOUNDÉ · DOUALA · CAMEROUN</span>
        </div>
        <div className="h-24 w-[1px] bg-gradient-to-b from-[#F5B923]/80 to-transparent" />
      </div>

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl">
          {/* Eyebrow Label */}
          <div className="hero-eyebrow mb-6 inline-flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#F5B923]" />
            <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-[#F5B923]">
              FIABILITY AFRICA BUILDING CONSTRUCTION
            </span>
          </div>

          {/* Monumental H1 */}
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-white">
            <span className="line-mask">
              <span className="hero-title-line">BÂTIR AUJOURD’HUI.</span>
            </span>
            <span className="line-mask mt-1 sm:mt-2">
              <span className="hero-title-line text-white">
                CONSTRUIRE LE{' '}
                <span className="text-[#F5B923]">FUTUR.</span>
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle mt-7 max-w-2xl text-base sm:text-lg lg:text-xl leading-relaxed text-white/85 font-light">
            Des solutions intégrées en ingénierie, construction et infrastructures pour
            accompagner vos projets de la conception à la réalisation.
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta-group mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#expertises"
              onClick={() => scrollToSection('#expertises')}
              className="group inline-flex items-center gap-3 bg-[#F5B923] px-7 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#17246F] transition-all duration-300 hover:bg-white shadow-[0_14px_34px_rgba(245,185,35,0.28)]"
            >
              <span>Découvrir nos services</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              onClick={() => scrollToSection('#contact')}
              className="group inline-flex items-center gap-3 border border-white/35 bg-white/5 backdrop-blur-md px-7 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-[#F5B923] hover:bg-[#17246F]/80"
            >
              <span>Discuter de votre projet</span>
              <ArrowUpRight className="h-4 w-4 text-[#F5B923] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Architectural Strip */}
        <div className="mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/15 pt-7">
          <div className="hero-meta">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5B923]">
              01 · Ingénierie &amp; Études
            </p>
            <p className="mt-1 text-sm text-white/75">
              Structurale, géotechnique, géophysique &amp; conception
            </p>
          </div>
          <div className="hero-meta">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5B923]">
              02 · Construction &amp; Génie Civil
            </p>
            <p className="mt-1 text-sm text-white/75">
              Bâtiments, infrastructures &amp; suivi d’exécution
            </p>
          </div>
          <div className="hero-meta flex items-center justify-between sm:justify-end gap-4">
            <div className="text-left sm:text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                Défiler pour explorer
              </p>
              <p className="mt-1 text-xs font-mono text-[#F5B923]">
                FAB CONSTRUCTION
              </p>
            </div>
            <div className="relative h-12 w-[2px] overflow-hidden bg-white/20">
              <div className="absolute top-0 left-0 h-1/2 w-full bg-[#F5B923] animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
