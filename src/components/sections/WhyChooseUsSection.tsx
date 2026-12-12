import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, ArrowUpRight } from 'lucide-react';
import { COMMITMENTS } from '../../data/content';
import { scrollToSection } from '../../hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

export const WhyChooseUsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Unique Section 6 Transition: diagonal lift + opposing vertical counter-parallax
      gsap.fromTo(
        '.why-reveal',
        { x: -32, y: 24, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.commitment-card',
        { x: 28, y: 44, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.commitments-grid',
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Subtle opposing counter-parallax on desktop
      if (window.innerWidth >= 1024) {
        gsap.to('.why-left-col', {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.to('.commitments-grid', {
          y: 26,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="engagements"
      ref={sectionRef}
      className="relative bg-[#F3F5F8] arch-grid-light py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Asymmetric Editorial Anchor */}
          <div className="why-left-col lg:col-span-5 space-y-6">
            <div className="why-reveal inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5B923]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#17246F]">
                POURQUOI NOUS CHOISIR ?
              </span>
            </div>

            <h2 className="why-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[1.05] tracking-[-0.025em] text-[#17246F]">
              LA FIABILITÉ DANS CHAQUE DÉTAIL.
            </h2>

            <p className="why-reveal text-base leading-relaxed text-[#20242D]/80">
              Construire un ouvrage durable exige bien plus que des matériaux : cela demande une
              maîtrise technique transversale, une écoute attentive et un engagement constant sur
              le terrain.
            </p>

            {/* Architectural Navy Manifesto Card */}
            <div className="why-reveal bg-[#17246F] p-7 text-white border-l-4 border-[#F5B923] shadow-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5B923] mb-3">
                Notre exigence
              </p>
              <p className="font-display text-lg sm:text-xl font-semibold leading-snug">
                Allier rigueur d’ingénierie et qualité d’exécution pour bâtir durablement au
                Cameroun et en Afrique.
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F5B923] hover:text-white transition-colors"
              >
                <span>Échanger avec nos ingénieurs</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Asymmetric 2x2 Staggered Commitments */}
          <div className="commitments-grid lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {COMMITMENTS.map((item, idx) => (
              <article
                key={item.number}
                className={`commitment-card group relative flex flex-col justify-between bg-white border border-[#17246F]/12 p-7 sm:p-8 transition-all duration-400 hover:border-[#17246F] hover:shadow-[0_20px_45px_rgba(23,36,111,0.1)] ${
                  idx % 2 === 1 ? 'sm:translate-y-8' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-3xl font-bold text-[#17246F]/20 group-hover:text-[#F5B923] transition-colors">
                      {item.number}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center bg-[#F3F5F8] text-[#17246F] group-hover:bg-[#17246F] group-hover:text-[#F5B923] transition-colors">
                      <Check className="h-4 w-4 stroke-[2.5]" />
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold leading-snug text-[#17246F]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#20242D]/75">
                    {item.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#17246F]/10 pt-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#17246F]/70">
                    {item.tag}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
