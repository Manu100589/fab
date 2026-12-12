import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Compass,
  Layers,
  Mountain,
  Ruler,
  Zap,
  Droplets,
  Drill,
  Landmark,
  ArrowUpRight,
} from 'lucide-react';
import { EXPERTISES, type ExpertiseItem } from '../../data/content';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Compass,
  Layers,
  Mountain,
  Ruler,
  Zap,
  Droplets,
  Drill,
  Landmark,
};

interface ExpertiseSectionProps {
  onSelectExpertise: (item: ExpertiseItem) => void;
}

export const ExpertiseSection: React.FC<ExpertiseSectionProps> = ({
  onSelectExpertise,
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Unique Section 3 Transition: sweeping architectural gold hairline + tracking compression
      gsap.fromTo(
        '.expertise-divider-rule',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.expertise-heading-reveal',
        { y: 36, opacity: 0, letterSpacing: '0.08em' },
        {
          y: 0,
          opacity: 1,
          letterSpacing: '-0.025em',
          duration: 1.0,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      // 3D perspective unfold cascade
      gsap.fromTo(
        '.expertise-card',
        { y: 64, opacity: 0, rotateX: 12, transformPerspective: 1000 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.95,
          stagger: 0.075,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.expertise-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform =
      'perspective(1100px) rotateY(0deg) rotateX(0deg) translateY(0px)';
  };

  return (
    <section
      id="expertises"
      ref={sectionRef}
      className="relative bg-[#F3F5F8] arch-grid-light py-24 lg:py-32"
    >
      {/* Sweeping Architectural Divider */}
      <div
        aria-hidden="true"
        className="expertise-divider-rule absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#17246F] via-[#F5B923] to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 lg:mb-18 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <div className="expertise-heading-reveal inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5B923]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#17246F]">
                NOS DOMAINES D’EXPERTISE
              </span>
            </div>
            <h2 className="expertise-heading-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[1.06] tracking-[-0.025em] text-[#17246F]">
              NOS COMPÉTENCES, VOTRE GARANTIE DE QUALITÉ.
            </h2>
          </div>

          <p className="expertise-heading-reveal max-w-md text-sm sm:text-base leading-relaxed text-[#20242D]/75">
            Huit pôles complémentaires pour concevoir, étudier et réaliser vos ouvrages avec
            précision et fiabilité.
          </p>
        </div>

        {/* 8-Card Architectural Grid */}
        <div className="expertise-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERTISES.map((item) => {
            const IconComponent = ICON_MAP[item.icon];
            return (
              <article
                key={item.id}
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                onClick={() => onSelectExpertise(item)}
                className="expertise-card card-3d-inner group relative flex flex-col overflow-hidden bg-white border border-[#17246F]/12 hover:border-[#F5B923] hover:shadow-[0_22px_50px_rgba(23,36,111,0.12)] cursor-pointer"
              >
                {/* Card Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#17246F]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1647]/80 via-[#0D1647]/15 to-transparent" />

                  {/* Number Badge */}
                  <span className="absolute top-3.5 left-3.5 bg-[#0D1647]/80 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[11px] font-mono font-semibold text-[#F5B923]">
                    {item.number}
                  </span>

                  {/* Minimalist Icon */}
                  <div className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center bg-white/95 text-[#17246F] shadow-md transition-colors duration-300 group-hover:bg-[#F5B923] group-hover:text-[#17246F]">
                    <IconComponent className="h-5 w-5 stroke-[1.75]" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div className="space-y-3">
                    <h3 className="font-display text-base font-bold uppercase leading-snug tracking-tight text-[#17246F] group-hover:text-[#0D1647]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#20242D]/75">
                      {item.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#17246F]/10 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#17246F] group-hover:text-[#DDA210] transition-colors">
                      <span>En savoir plus</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <span className="h-[2px] w-6 bg-[#17246F]/15 transition-all duration-300 group-hover:w-10 group-hover:bg-[#F5B923]" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
