import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ShieldCheck, Compass, HardHat } from 'lucide-react';
import { scrollToSection } from '../../hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Unique Section 2 Transition: architectural curtain radius morph on overlap
      gsap.fromTo(
        sectionRef.current,
        { borderTopLeftRadius: '3rem', borderTopRightRadius: '3rem' },
        {
          borderTopLeftRadius: '0rem',
          borderTopRightRadius: '0rem',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 95%',
            end: 'top 25%',
            scrub: 0.6,
          },
        }
      );

      // Text reveal
      gsap.fromTo(
        '.about-reveal',
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.11,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      // Diagonal architectural polygon wipe on image
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: 'polygon(0% 100%, 100% 88%, 100% 100%, 0% 100%)' },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 1.35,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );

      // Subtle inner parallax zoom
      gsap.fromTo(
        imageRef.current,
        { scale: 1.14, yPercent: -5 },
        {
          scale: 1.0,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="apropos"
      ref={sectionRef}
      className="relative z-20 -mt-10 rounded-t-[2rem] bg-white pt-20 pb-24 lg:pt-28 lg:pb-32 shadow-[0_-24px_60px_rgba(11,18,56,0.22)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Text */}
          <div className="lg:col-span-6 space-y-7">
            <div className="about-reveal inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5B923]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#17246F]">
                PRÉSENTATION · QUI SOMMES-NOUS
              </span>
            </div>

            <h2 className="about-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[1.06] tracking-[-0.025em] text-[#17246F]">
              L’INGÉNIERIE AU SERVICE DE VOS AMBITIONS.
            </h2>

            <p className="about-reveal text-base sm:text-lg leading-relaxed text-[#20242D]/85">
              FIABILITY AFRICA BUILDING CONSTRUCTION accompagne les particuliers, les entreprises
              et les organisations dans leurs projets de construction et d’ingénierie. De l’étude
              technique à la réalisation, nous proposons des solutions adaptées aux exigences de
              chaque projet.
            </p>

            <p className="about-reveal text-sm sm:text-base leading-relaxed text-[#20242D]/70">
              En réunissant sous une même direction les compétences en études structurales,
              géotechnique, génie civil, conception des plans, électricité, plomberie et forages,
              FAB CONSTRUCTION offre une maîtrise technique cohérente à chaque phase du chantier.
            </p>

            {/* Three Architectural Discipline Pillars (no fabricated stats) */}
            <div className="about-reveal grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#17246F]/12 pt-7">
              <div className="space-y-2">
                <Compass className="h-5 w-5 text-[#F5B923]" />
                <h3 className="font-display text-sm font-bold uppercase text-[#17246F]">
                  Études &amp; Conseil
                </h3>
                <p className="text-xs leading-relaxed text-[#20242D]/70">
                  Analyses structurales, géotechniques et géophysiques rigoureuses.
                </p>
              </div>
              <div className="space-y-2">
                <HardHat className="h-5 w-5 text-[#F5B923]" />
                <h3 className="font-display text-sm font-bold uppercase text-[#17246F]">
                  BTP &amp; Génie Civil
                </h3>
                <p className="text-xs leading-relaxed text-[#20242D]/70">
                  Conception des plans, construction d’ouvrages et infrastructures.
                </p>
              </div>
              <div className="space-y-2">
                <ShieldCheck className="h-5 w-5 text-[#F5B923]" />
                <h3 className="font-display text-sm font-bold uppercase text-[#17246F]">
                  Réseaux &amp; Forages
                </h3>
                <p className="text-xs leading-relaxed text-[#20242D]/70">
                  Électricité domestique et industrielle, plomberie et forages.
                </p>
              </div>
            </div>

            <div className="about-reveal pt-2">
              <a
                href="#expertises"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#expertises');
                }}
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#17246F] hover:text-[#DDA210] transition-colors"
              >
                <span>Explorer nos 8 domaines d’expertise</span>
                <ArrowUpRight className="h-4 w-4 text-[#F5B923] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Immersive Photograph with Clip-Path Reveal */}
          <div className="lg:col-span-6 relative">
            {/* Architectural offset backdrop frame */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-5 -right-5 h-full w-full border border-[#17246F]/15 bg-[#F3F5F8] -z-10"
            />
            <div
              ref={imageWrapRef}
              className="relative aspect-[4/5] w-full overflow-hidden bg-[#17246F] shadow-2xl"
            >
              <img
                ref={imageRef}
                src="/images/about-engineer.webp"
                alt="Équipe d’ingénieurs FAB CONSTRUCTION en gilets officiels étudiant les plans sur le terrain"
                loading="lazy"
                className="h-full w-full object-cover object-center will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1647]/70 via-transparent to-transparent" />

              {/* Editorial caption plate */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between border-t border-white/25 pt-4 text-white">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F5B923]">
                    FAB CONSTRUCTION
                  </p>
                  <p className="font-display text-base font-semibold">
                    Ensemble Bâtissons l’Afrique
                  </p>
                </div>
                <span className="hidden sm:inline-block border border-white/25 bg-[#0B1238]/60 backdrop-blur-sm px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.16em]">
                  Cameroun
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
