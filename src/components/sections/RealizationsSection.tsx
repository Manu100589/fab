import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MoveHorizontal,
  X,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  REALIZATIONS,
  type ProjectCategory,
} from '../../data/content';

gsap.registerPlugin(ScrollTrigger);

export const RealizationsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Tous');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [progressPercent, setProgressPercent] = useState(0);

  const outerRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Tous') return REALIZATIONS;
    return REALIZATIONS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(
    () => ({
      Tous: REALIZATIONS.length,
      Bâtiments: REALIZATIONS.filter((i) => i.category === 'Bâtiments').length,
      'Génie civil': REALIZATIONS.filter((i) => i.category === 'Génie civil').length,
      'Études techniques': REALIZATIONS.filter((i) => i.category === 'Études techniques').length,
    }),
    []
  );

  // Entrance aperture transition (clip-path expansion + background morph)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: 'inset(3% 2.5% 3% 2.5% round 24px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: outerRef.current,
              start: 'top 92%',
              end: 'top 25%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.fromTo(
        '.real-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: outerRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, outerRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven pinned horizontal slider on desktop (works for EVERY category!)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    const pinEl = pinSectionRef.current;

    if (!track || !viewport || !pinEl) return;

    // Reset position on category change
    gsap.set(track, { x: 0 });
    setProgressPercent(0);

    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      const distance = getDistance();
      if (distance <= 10) return;

      const cards = gsap.utils.toArray<HTMLElement>('.real-slide-card', track);
      const quickSkew = gsap.quickTo(cards, 'skewX', {
        duration: 0.35,
        ease: 'power2.out',
      });

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => `+=${Math.round(getDistance() * 0.85)}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setProgressPercent(Math.round(self.progress * 100));
            const velocity = gsap.utils.clamp(-4, 4, self.getVelocity() / -600);
            quickSkew(velocity);
          },
          onScrubComplete: () => {
            quickSkew(0);
          },
        },
      });
    });

    // Refresh downstream triggers (Methodology, CTA, Contact, Footer)
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(raf);
      mm.revert();
      ScrollTrigger.refresh();
    };
  }, [activeCategory, filteredItems.length]);

  // Lightbox keyboard controls
  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const scrollMobileTrack = (dir: 'left' | 'right') => {
    const vp = viewportRef.current;
    if (!vp) return;
    vp.scrollBy({
      left: dir === 'right' ? 380 : -380,
      behavior: 'smooth',
    });
  };

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="realisations"
      ref={outerRef}
      className="relative bg-[#F3F5F8]"
    >
      <div
        ref={frameRef}
        className="relative bg-gradient-to-b from-[#0B1238] via-[#101B57] to-[#17246F] text-white arch-grid-dark overflow-hidden"
      >
        <div
          ref={pinSectionRef}
          className="flex min-h-screen flex-col justify-center py-20 lg:py-24"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
              <div className="max-w-3xl space-y-3">
                <div className="real-reveal inline-flex items-center gap-3">
                  <span className="h-[2px] w-8 bg-[#F5B923]" />
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5B923]">
                    NOS RÉALISATIONS · CHANTIERS &amp; TERRAIN
                  </span>
                </div>
                <h2 className="real-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[1.04] tracking-[-0.025em] text-white">
                  DES PROJETS QUI PRENNENT FORME.
                </h2>
              </div>

              {/* Filter Pills */}
              <div
                role="tablist"
                aria-label="Filtrer les réalisations"
                className="real-reveal flex flex-wrap items-center gap-2"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setLightboxIndex(null);
                        setActiveCategory(category);
                      }}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] border transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'bg-[#F5B923] text-[#17246F] border-[#F5B923]'
                          : 'bg-white/5 text-white/80 border-white/15 hover:border-[#F5B923]/60 hover:text-white'
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 ${
                          isActive
                            ? 'bg-[#17246F]/15 text-[#17246F]'
                            : 'bg-white/10 text-white/70'
                        }`}
                      >
                        {categoryCounts[category]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Slider Meta & Scroll Hint */}
            <div className="real-reveal mb-7 flex flex-wrap items-center justify-between gap-4 border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-2.5 text-xs text-white/85">
              <div className="flex items-center gap-2.5">
                <Camera className="h-4 w-4 text-[#F5B923] shrink-0" />
                <span>
                  <strong>Photographies de chantiers FAB CONSTRUCTION</strong> — Faites
                  défiler pour parcourir la galerie ou cliquez pour agrandir.
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="hidden lg:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5B923]">
                  <MoveHorizontal className="h-3.5 w-3.5" />
                  <span>Défilement horizontal · {progressPercent}%</span>
                </span>

                {/* Mobile/Tablet Manual Slider Arrows */}
                <div className="flex lg:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollMobileTrack('left')}
                    aria-label="Défiler vers la gauche"
                    className="flex h-8 w-8 items-center justify-center border border-white/20 hover:border-[#F5B923] hover:text-[#F5B923] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollMobileTrack('right')}
                    aria-label="Défiler vers la droite"
                    className="flex h-8 w-8 items-center justify-center border border-white/20 hover:border-[#F5B923] hover:text-[#F5B923] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Slider Track Viewport */}
          <div
            ref={viewportRef}
            className="w-full overflow-x-auto lg:overflow-hidden px-4 sm:px-6 lg:px-12 pb-2"
          >
            <div
              ref={trackRef}
              className="flex w-max items-stretch gap-5 sm:gap-6 lg:gap-7 will-change-transform pr-8 lg:pr-24"
            >
              {filteredItems.map((item, idx) => {
                const widthClass =
                  item.aspect === 'wide'
                    ? 'w-[82vw] sm:w-[460px] lg:w-[540px]'
                    : item.aspect === 'tall'
                    ? 'w-[74vw] sm:w-[330px] lg:w-[360px]'
                    : 'w-[78vw] sm:w-[400px] lg:w-[430px]';

                return (
                  <article
                    key={item.id}
                    onClick={() => setLightboxIndex(idx)}
                    className={`real-slide-card group relative shrink-0 overflow-hidden border border-white/15 bg-[#0D1647]/90 hover:border-[#F5B923] transition-colors duration-300 cursor-pointer will-change-transform ${widthClass}`}
                  >
                    <div className="relative h-[360px] sm:h-[410px] lg:h-[440px] w-full overflow-hidden">
                      <img
                        src={item.image}
                        alt={`${item.title} — ${item.projectGroup}`}
                        loading={idx < 4 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1238]/95 via-[#0B1238]/25 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="bg-[#0B1238]/85 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5B923]">
                          {item.category}
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 items-center justify-center bg-[#0B1238]/75 backdrop-blur-md border border-white/20 text-white opacity-85 transition-all duration-300 group-hover:bg-[#F5B923] group-hover:text-[#17246F] group-hover:border-[#F5B923]"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      {/* Bottom Overlay Info */}
                      <div className="absolute bottom-5 left-5 right-5 space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#F5B923]/95">
                          <span className="truncate">{item.projectGroup}</span>
                          <span className="text-white/70 shrink-0">
                            {String(idx + 1).padStart(2, '0')} /{' '}
                            {String(filteredItems.length).padStart(2, '0')}
                          </span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug tracking-tight text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm leading-relaxed text-white/75 line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Horizontal Scroll Progress Bar (Desktop) */}
          <div className="mx-auto mt-7 hidden lg:flex w-full max-w-7xl items-center gap-5 px-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
              01
            </span>
            <div className="relative h-[2px] flex-1 bg-white/15 overflow-hidden">
              <div
                style={{ width: `${Math.max(6, progressPercent)}%` }}
                className="h-full bg-gradient-to-r from-[#F5B923] to-[#FFD56B] transition-[width] duration-150"
              />
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5B923]">
              {String(filteredItems.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Fullscreen Architectural Lightbox */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#070C26]/95 backdrop-blur-lg p-4 sm:p-8"
        >
          <div
            onClick={() => setLightboxIndex(null)}
            className="absolute inset-0"
          />

          <div className="relative z-10 flex w-full max-w-5xl flex-col bg-[#0D1647] border border-white/15 shadow-2xl overflow-hidden">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="bg-[#F5B923] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#17246F]">
                  {activeLightboxItem.category}
                </span>
                <span className="text-xs font-mono text-white/70">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fermer l'aperçu"
                className="flex h-9 w-9 items-center justify-center border border-white/20 text-white hover:bg-[#F5B923] hover:text-[#17246F] hover:border-[#F5B923] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex items-center justify-center bg-[#070C26] max-h-[68vh] overflow-hidden">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Photo précédente"
                    className="absolute left-3 sm:left-5 flex h-11 w-11 items-center justify-center bg-[#0B1238]/80 border border-white/20 text-white hover:bg-[#F5B923] hover:text-[#17246F] hover:border-[#F5B923] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Photo suivante"
                    className="absolute right-3 sm:right-5 flex h-11 w-11 items-center justify-center bg-[#0B1238]/80 border border-white/20 text-white hover:bg-[#F5B923] hover:text-[#17246F] hover:border-[#F5B923] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#F5B923]">
                  {activeLightboxItem.projectGroup} · {activeLightboxItem.subtitle}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1">
                  {activeLightboxItem.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
