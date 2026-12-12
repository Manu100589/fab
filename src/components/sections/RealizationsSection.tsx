import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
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
  const sectionRef = useRef<HTMLElement>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Tous') return REALIZATIONS;
    return REALIZATIONS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      Tous: REALIZATIONS.length,
      Bâtiments: REALIZATIONS.filter((i) => i.category === 'Bâtiments').length,
      'Génie civil': REALIZATIONS.filter((i) => i.category === 'Génie civil').length,
      'Études techniques': REALIZATIONS.filter((i) => i.category === 'Études techniques').length,
    };
    return counts;
  }, []);

  // Background morphing + section header reveal
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { backgroundColor: '#0C1442' },
        {
          backgroundColor: '#17246F',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: true,
          },
        }
      );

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
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Smooth card reveal on filter change
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      '.real-card',
      { opacity: 0, y: 26 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.045,
        ease: 'power3.out',
        overwrite: 'auto',
      }
    );
  }, [activeCategory]);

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

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="realisations"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0C1442] py-24 lg:py-32 text-white arch-grid-dark"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-3xl space-y-4">
            <div className="real-reveal inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5B923]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5B923]">
                NOS RÉALISATIONS · CHANTIERS &amp; TERRAIN
              </span>
            </div>
            <h2 className="real-reveal font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase leading-[1.06] tracking-[-0.025em] text-white">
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
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border transition-all duration-300 cursor-pointer ${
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

        {/* Authentic Field Photography Banner */}
        <div className="real-reveal mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-3 text-xs text-white/85">
          <div className="flex items-center gap-2.5">
            <Camera className="h-4 w-4 text-[#F5B923] shrink-0" />
            <span>
              <strong>Photographies de chantiers FAB CONSTRUCTION</strong> — Cliquez sur
              n’importe quel visuel pour l’inspecter en plein écran.
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5B923] shrink-0">
            {filteredItems.length} visuel{filteredItems.length > 1 ? 's' : ''} affiché
            {filteredItems.length > 1 ? 's' : ''}
          </span>
        </div>

        {/* Architectural Varied-Format Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {filteredItems.map((item, idx) => {
            let colSpanClass = 'lg:col-span-6';
            if (activeCategory === 'Tous') {
              if (idx >= 2 && idx <= 4) colSpanClass = 'lg:col-span-4';
              else if (idx >= 5 && idx <= 8) colSpanClass = 'lg:col-span-3';
              else colSpanClass = 'lg:col-span-6';
            } else if (activeCategory === 'Bâtiments') {
              colSpanClass = idx >= 2 && idx <= 4 ? 'lg:col-span-4' : 'lg:col-span-6';
            } else if (activeCategory === 'Études techniques') {
              colSpanClass = 'lg:col-span-3';
            } else {
              colSpanClass = 'lg:col-span-6';
            }

            const heightClass =
              colSpanClass === 'lg:col-span-3'
                ? 'h-[380px] sm:h-[420px]'
                : colSpanClass === 'lg:col-span-4'
                ? 'h-[320px] sm:h-[360px]'
                : 'h-[340px] sm:h-[390px]';

            return (
              <article
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className={`real-card group relative flex flex-col overflow-hidden border border-white/15 bg-[#0D1647]/80 hover:border-[#F5B923]/80 transition-colors duration-300 cursor-pointer ${colSpanClass}`}
              >
                <div className={`relative w-full overflow-hidden ${heightClass}`}>
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.projectGroup}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1238]/95 via-[#0B1238]/25 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="bg-[#0B1238]/85 backdrop-blur-md border border-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5B923]">
                      {item.category}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 items-center justify-center bg-[#0B1238]/75 backdrop-blur-md border border-white/20 text-white opacity-80 transition-all duration-300 group-hover:bg-[#F5B923] group-hover:text-[#17246F] group-hover:border-[#F5B923] group-hover:opacity-100"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Bottom Overlay Info */}
                  <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-[#F5B923]/90">
                      <span className="truncate">{item.projectGroup}</span>
                      <span className="text-white/60 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold leading-snug tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-white/75 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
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

              {/* Prev / Next Controls */}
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
