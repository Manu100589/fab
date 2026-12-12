import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { METHODOLOGY_STEPS } from '../../data/content';

gsap.registerPlugin(ScrollTrigger);

export const MethodologySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Scrubbed vertical progress line
      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.method-steps-list',
              start: 'top 65%',
              end: 'bottom 60%',
              scrub: 0.4,
            },
          }
        );
      }

      // Unique Section 5 Transition: crisp horizontal slide-in per step card + blueprint axis draw
      const stepCards = gsap.utils.toArray<HTMLElement>('.method-step-card');
      stepCards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { x: 44, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              once: true,
            },
          }
        );

        ScrollTrigger.create({
          trigger: card,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="methodologie"
      ref={sectionRef}
      className="relative bg-white py-24 lg:py-32 border-b border-[#17246F]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Storytelling Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5B923]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#17246F]">
                NOTRE MÉTHODOLOGIE
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[1.06] tracking-[-0.025em] text-[#17246F]">
              DE L’IDÉE À LA RÉALISATION.
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[#20242D]/75 max-w-md">
              Une démarche structurée en cinq étapes clés pour maîtriser la qualité technique,
              sécuriser l’exécution et assurer un suivi transparent de chaque projet.
            </p>

            {/* Live Step Indicator Plate */}
            <div className="hidden lg:block border border-[#17246F]/12 bg-[#F3F5F8] p-6 mt-8">
              <div className="flex items-baseline justify-between border-b border-[#17246F]/10 pb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#20242D]/60">
                  Étape active
                </span>
                <span className="font-display text-3xl font-bold text-[#17246F]">
                  {METHODOLOGY_STEPS[activeIndex].number}
                  <span className="text-base font-normal text-[#20242D]/40"> / 05</span>
                </span>
              </div>
              <div className="pt-4 space-y-1.5">
                <p className="font-display text-lg font-bold uppercase text-[#17246F]">
                  {METHODOLOGY_STEPS[activeIndex].title}
                </p>
                <p className="text-xs leading-relaxed text-[#20242D]/75">
                  {METHODOLOGY_STEPS[activeIndex].focus}
                </p>
              </div>
            </div>
          </div>

          {/* Right Animated Vertical Timeline */}
          <div className="method-steps-list relative lg:col-span-7 pl-8 sm:pl-12">
            {/* Background Vertical Track */}
            <div
              aria-hidden="true"
              className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-[#17246F]/12"
            >
              <div
                ref={lineFillRef}
                className="h-full w-full origin-top bg-gradient-to-b from-[#F5B923] via-[#17246F] to-[#F5B923]"
              />
            </div>

            <div className="space-y-8 sm:space-y-10">
              {METHODOLOGY_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <article
                    key={step.number}
                    className={`method-step-card relative border p-6 sm:p-8 transition-all duration-500 ${
                      isActive
                        ? 'border-[#17246F] bg-[#F3F5F8]/80 shadow-[0_18px_40px_rgba(23,36,111,0.08)]'
                        : 'border-[#17246F]/12 bg-white hover:border-[#17246F]/35'
                    }`}
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[30px] sm:-left-[40px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'border-[#17246F] bg-[#F5B923] scale-125'
                          : 'border-[#17246F]/30 bg-white'
                      }`}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#F5B923] bg-[#17246F] px-2.5 py-1">
                        ÉTAPE {step.number}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#20242D]/45">
                        Phase {idx + 1} sur 5
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#17246F]">
                      {step.number} — {step.title}
                    </h3>

                    <p className="mt-2.5 text-base font-medium text-[#20242D]">
                      {step.description}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#20242D]/70">
                      {step.focus}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
