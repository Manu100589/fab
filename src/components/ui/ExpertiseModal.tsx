import React, { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { ExpertiseItem } from '../../data/content';

interface ExpertiseModalProps {
  item: ExpertiseItem | null;
  onClose: () => void;
  onRequestQuote: (projectType: string) => void;
}

export const ExpertiseModal: React.FC<ExpertiseModalProps> = ({
  item,
  onClose,
  onRequestQuote,
}) => {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="expertise-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0B1238]/80 backdrop-blur-md transition-opacity"
      />

      <div
        data-lenis-prevent
        className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#17246F]/15 shadow-2xl"
      >
        <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#17246F]">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1647]/95 via-[#0D1647]/40 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center bg-[#0D1647]/80 text-white border border-white/20 hover:bg-[#F5B923] hover:text-[#17246F] hover:border-[#F5B923] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#F5B923] mb-2">
              <span>EXPERTISE {item.number}</span>
              <span className="h-[1px] w-8 bg-[#F5B923]/60" />
            </span>
            <h3
              id="expertise-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight"
            >
              {item.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-base sm:text-lg leading-relaxed text-[#20242D]/85">
            {item.detailedDescription}
          </p>

          <div className="border-t border-[#17246F]/10 pt-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#17246F] mb-4">
              Périmètre d’intervention
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {item.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-start gap-2.5 text-sm text-[#20242D]/85"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5B923] mt-0.5" />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-[#17246F]/10 pt-6">
            <p className="text-xs text-[#20242D]/60">
              Besoin d’un accompagnement sur ce domaine ? Échangez avec nos équipes techniques.
            </p>
            <button
              type="button"
              onClick={() => {
                onRequestQuote(item.title);
                onClose();
              }}
              className="inline-flex items-center justify-center gap-2 bg-[#17246F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#F5B923] hover:text-[#17246F] transition-colors shrink-0 cursor-pointer"
            >
              <span>Discuter de ce besoin</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
